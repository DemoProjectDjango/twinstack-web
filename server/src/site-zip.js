import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { unzipSync } from "fflate";
import { sitePages } from "./navigation.js";
import { addressOfFile, titleOf } from "./original-pages.js";
import { inside, readSiteConfig } from "./site-files.js";
import { WorkspaceError, acquire, previewPath, workspaceDir } from "./workspace.js";

// Upload a website (.zip): a whole website's files, brought into a site the way an imported
// repository's are. The zip comes in pieces (the server in front takes 16 MB a request), is
// unpacked here with strict limits, and its pages land at their own addresses in the repository's
// root, where original-pages.js lists them for "Bring in all"; every other file goes under static/,
// which the build publishes at the site's root, so /assets/img/logo.png keeps its address without
// touching the template's own assets/ folder. Unpacking only stages the files and compares them with
// the site (importZip); the owner then sees every page and file, can look at them, and chooses what
// to add (applyZipReview), so nothing the site has is replaced without asking. Every file left out
// is reported with its reason. What's added is ordinary unpublished changes.

const ZIP_DIR = ".git/twinstack-zip";
export const MAX_ZIP_BYTES = 200 * 1024 * 1024;
const MAX_CHUNK_BYTES = 8 * 1024 * 1024;
const MAX_FILES = 4000;
const MAX_TOTAL_BYTES = 400 * 1024 * 1024;
const MAX_FILE_BYTES = 40 * 1024 * 1024;
// A file that unpacks to this many times its packed size is a zip bomb, not a website.
const MAX_RATIO = 200;
const UPLOAD_ID = /^[a-z0-9]{16,32}$/;

// The repository's own folders: a page there isn't an old page of the site, and a file there would
// mix with the template's.
const RESERVED = new Set(["node_modules", "dist", "content", "templates", "scripts", "styles", "static", "assets", "knowledge", "public"]);
// What a website is made of.
const ALLOWED = new Set([
  "html", "htm", "css", "js", "mjs", "json", "map", "xml", "txt", "webmanifest", "ics", "vcf", "csv",
  "png", "jpg", "jpeg", "gif", "webp", "avif", "svg", "ico", "bmp",
  "woff", "woff2", "ttf", "otf", "eot",
  "pdf", "mp4", "webm", "mp3", "ogg", "wav", "vtt",
]);
// Made by the build: a file of the old site at one of these addresses would be replaced or replace it.
const BUILT = new Set(["sitemap.xml", "rss.xml", "robots.txt", "search-index.json", "agent-index.json", "CNAME", "_redirects", "404.html"]);

/** One piece of an upload, in order. `index` 0 starts it; returns the bytes received so far. */
export async function receiveZipChunk(key, { id, index, data }) {
  if (typeof id !== "string" || !UPLOAD_ID.test(id)) throw new WorkspaceError("That upload isn't one this site started.", 400);
  if (!Number.isInteger(index) || index < 0) throw new WorkspaceError("A piece of the upload came without its place.", 400);
  if (typeof data !== "string" || !data) throw new WorkspaceError("A piece of the upload was empty.", 400);
  const bytes = Buffer.from(data, "base64");
  if (!bytes.length || bytes.length > MAX_CHUNK_BYTES) throw new WorkspaceError("A piece of the upload was the wrong size.", 400);
  const dir = path.join(workspaceDir(key), ZIP_DIR);
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${id}.zip`);
  const stateFile = path.join(dir, `${id}.json`);
  const state = index === 0 ? { next: 0, bytes: 0 } : JSON.parse(await fs.readFile(stateFile, "utf8").catch(() => "null") ?? "null");
  if (!state || state.next !== index) throw new WorkspaceError("Pieces of the upload arrived out of order. Upload the zip again.", 409);
  if (state.bytes + bytes.length > MAX_ZIP_BYTES) throw new WorkspaceError(`The zip is over ${MAX_ZIP_BYTES / 1024 / 1024} MB.`, 413);
  if (index === 0) await fs.writeFile(file, bytes);
  else await fs.appendFile(file, bytes);
  const next = { next: index + 1, bytes: state.bytes + bytes.length };
  await fs.writeFile(stateFile, JSON.stringify(next));
  return { received: next.bytes };
}

/** A zip entry's name as a safe path inside the website, or null to leave it out (with why). */
function entryPath(raw) {
  const name = String(raw).replace(/\\/g, "/");
  if (name.endsWith("/")) return { skip: null };
  if (/^\/|^[a-z]:/i.test(name) || name.split("/").includes("..")) return { skip: "its path leads outside the website" };
  const parts = name.split("/").filter((p) => p && p !== ".");
  if (!parts.length) return { skip: null };
  if (parts[0] === "__MACOSX" || parts.some((p) => p.startsWith(".")) || /^(Thumbs\.db|desktop\.ini)$/i.test(parts.at(-1))) return { skip: null };
  return { parts };
}

// The unpacked website waits here, outside the site, until the owner chooses what to add: nothing
// the site has is replaced without asking. Its files are served for viewing under a signed preview
// URL (PREVIEW_ROOTS.upload in workspace.js), so a page shows with its own pictures and styles.
const REVIEW_DIR = ".git/twinstack-zip-review";
const REVIEW_FILE = "review.json";
const HEADER_PARTIAL = "templates/partials/header.html";

const sameAddress = (url) => url.replace(/(^|\/)index\.html$/, "$1");

/** Whether two files hold the same bytes. */
async function sameBytes(file, bytes) {
  const now = await fs.readFile(file).catch(() => null);
  return Boolean(now && now.length === bytes.length && now.equals(Buffer.from(bytes)));
}

/** Where the site's header and footer come from now: the template's ("standard"), the AI's ("designed") or a converted page's ("copied"). */
async function chromeKind(root) {
  const header = (await fs.readFile(path.join(root, HEADER_PARTIAL), "utf8").catch(() => "")) ?? "";
  if (header.includes('data-designed="copied"')) return "copied";
  if (/\sdata-designed\s*=/.test(header)) return "designed";
  return "standard";
}

/**
 * Unpacks the uploaded zip next to the site (never into it) and compares every file with what the
 * site has. Returns the review: `{ name, items, skipped, chrome, previewUrl, sitePreviewUrl }`,
 * each item `{ path, kind: "page" | "file", target, address?, size, status, title?, existing? }`:
 * - `new`: nothing at that place yet;
 * - `same`: the site already has exactly this file (an earlier upload), so there's nothing to do;
 * - `changed`: the site has a different file there (an earlier upload's), which it would replace;
 * - `replaces-page`: a page for an address the site already has a page at (`existing`: its title
 *   and file), which bringing it in would replace.
 */
export async function importZip(key, { id, name }) {
  if (typeof id !== "string" || !UPLOAD_ID.test(id)) throw new WorkspaceError("That upload isn't one this site started.", 400);
  const root = workspaceDir(key);
  const dir = path.join(root, ZIP_DIR);
  const zipFile = path.join(dir, `${id}.zip`);
  const label = typeof name === "string" && name.trim() ? name.trim().slice(0, 120) : "the zip";
  let packed;
  try {
    packed = await fs.readFile(zipFile);
  } catch {
    throw new WorkspaceError("The upload isn't there any more. Upload the zip again.", 409);
  }
  const skipped = [];
  const skip = (entry, reason) => skipped.length < 200 && skipped.push({ name: String(entry).slice(0, 200), reason });
  let count = 0;
  let total = 0;
  let files;
  try {
    // The sizes are checked before anything is unpacked, from what each entry says it holds.
    files = unzipSync(new Uint8Array(packed), {
      filter: (entry) => {
        const where = entryPath(entry.name);
        if (!where.parts) {
          if (where.skip) skip(entry.name, where.skip);
          return false;
        }
        const ext = path.posix.extname(entry.name).slice(1).toLowerCase();
        if (!ALLOWED.has(ext)) return skip(entry.name, `.${ext || "?"} files aren't part of a website here`), false;
        if (entry.originalSize > MAX_FILE_BYTES) return skip(entry.name, `it's over ${MAX_FILE_BYTES / 1024 / 1024} MB`), false;
        if (entry.size > 0 && entry.originalSize / entry.size > MAX_RATIO) return skip(entry.name, "it unpacks to far more than its size"), false;
        if (count >= MAX_FILES) return skip(entry.name, `the zip has more than ${MAX_FILES} files`), false;
        if (total + entry.originalSize > MAX_TOTAL_BYTES) return skip(entry.name, `the files add up to over ${MAX_TOTAL_BYTES / 1024 / 1024} MB`), false;
        count += 1;
        total += entry.originalSize;
        return true;
      },
    });
  } catch (err) {
    // The unzip library's own words ("invalid zip data") mean nothing to an owner.
    const why = /encrypt/i.test(err.message) ? "it has a password" : /zip64|unsupported|unknown compression/i.test(err.message) ? "it was made in a way this can't read" : "it's damaged or isn't really a zip file";
    throw new WorkspaceError(`${label} couldn't be opened: ${why}. Make it again with your computer's "Compress" (or "Send to → Compressed folder") and upload that.`, 400);
  } finally {
    // Only this upload's pieces: another tab's upload may still be arriving.
    await Promise.all([zipFile, path.join(dir, `${id}.json`)].map((f) => fs.rm(f, { force: true }).catch(() => {})));
  }

  // One folder around everything ("my-site/index.html") is the zip's, not the website's.
  const entries = Object.entries(files).map(([entry, bytes]) => ({ parts: entryPath(entry).parts, bytes, entry }));
  const tops = new Set(entries.map((e) => (e.parts.length > 1 ? e.parts[0] : "")));
  if (tops.size === 1 && !tops.has("") && !entries.some((e) => /\.html?$/i.test(e.parts[0]))) for (const e of entries) e.parts = e.parts.slice(1);

  const pages = await sitePages(root, await readSiteConfig(key));
  const review = path.join(root, REVIEW_DIR);
  const staged = path.join(review, "files");
  const items = [];
  const release = acquire(key, "unpacking the website's files");
  try {
    // One upload waits at a time: a new one replaces the one before.
    await fs.rm(review, { recursive: true, force: true });
    for (const { parts, bytes, entry } of entries) {
      if (!parts.length) continue;
      if (bytes.length > MAX_FILE_BYTES) {
        skip(entry, `it's over ${MAX_FILE_BYTES / 1024 / 1024} MB`);
        continue;
      }
      const rel = parts.join("/");
      const page = /\.html?$/i.test(rel) && !RESERVED.has(parts[0]) && !BUILT.has(rel);
      // An empty page would only start a bring-in of nothing.
      if (page && !Buffer.from(bytes).toString("utf8").trim()) {
        skip(entry, "it's an empty page");
        continue;
      }
      // A page stays at its address (original-pages.js brings it in); anything else is published
      // as it is from static/, at the same address.
      const target = page ? rel : `static/${rel}`;
      if (!page && (BUILT.has(rel) || (parts[0] === "assets" && existsSync(path.join(root, rel))))) {
        skip(entry, "your site already has its own file at that address");
        continue;
      }
      const full = inside(staged, rel);
      await fs.mkdir(path.dirname(full), { recursive: true });
      await fs.writeFile(full, bytes);
      const there = inside(root, target);
      const item = { path: rel, kind: page ? "page" : "file", target, size: bytes.length, status: "new" };
      if (existsSync(there)) item.status = (await sameBytes(there, bytes)) ? "same" : "changed";
      if (page) {
        item.address = addressOfFile(rel);
        const html = Buffer.from(bytes).toString("utf8");
        item.title = titleOf(html);
        const existing = pages.find((p) => sameAddress(p.url) === item.address);
        // The same file as before keeps its page; anything else at that address would replace it.
        if (existing && item.status !== "same") {
          item.status = "replaces-page";
          item.existing = { title: existing.title, file: existing.file };
        }
      }
      items.push(item);
    }
    if (!items.length) {
      await fs.rm(review, { recursive: true, force: true });
      throw new WorkspaceError(`Nothing in ${label} could be added${skipped.length ? `: ${skipped[0].reason}` : ""}.`, 400);
    }
    if (!items.some((i) => i.kind === "page")) {
      await fs.rm(review, { recursive: true, force: true });
      throw new WorkspaceError(`${label} has no web pages (.html files), so there's nothing to bring in.`, 400);
    }
    const order = { page: 0, file: 1 };
    items.sort((a, b) => order[a.kind] - order[b.kind] || a.path.localeCompare(b.path));
    const saved = { name: label, createdAt: new Date().toISOString(), items, skipped, chrome: await chromeKind(root) };
    await fs.writeFile(path.join(review, REVIEW_FILE), JSON.stringify(saved));
    return reviewView(key, saved);
  } finally {
    release();
  }
}

const reviewView = (key, saved) => ({ ...saved, previewUrl: previewPath(key, "upload"), sitePreviewUrl: previewPath(key, "site") });

/** The upload waiting for the owner's choice, or null. */
export async function readZipReview(key) {
  const text = await fs.readFile(path.join(workspaceDir(key), REVIEW_DIR, REVIEW_FILE), "utf8").catch(() => null);
  if (!text) return null;
  try {
    return reviewView(key, JSON.parse(text));
  } catch {
    return null;
  }
}

/** Throws the waiting upload away. */
export async function discardZipReview(key) {
  await fs.rm(path.join(workspaceDir(key), REVIEW_DIR), { recursive: true, force: true });
}

/**
 * Adds the files the owner chose (`paths`, from the review's items) to the site and throws the rest
 * away. A file the site already has exactly is never written again. Returns
 * `{ name, pages: [file], files, replaced, left }`: `pages` the page files to bring in, `left` how
 * many files that would have replaced something were kept as they were.
 */
export async function applyZipReview(key, { paths }) {
  if (!Array.isArray(paths) || paths.some((p) => typeof p !== "string")) throw new WorkspaceError("Say which files to add.", 400);
  const saved = await readZipReview(key);
  if (!saved) throw new WorkspaceError("That upload isn't waiting any more. Upload the zip again.", 409);
  const chosen = new Set(paths);
  const root = workspaceDir(key);
  const staged = path.join(root, REVIEW_DIR, "files");
  const pages = [];
  let written = 0;
  let replaced = 0;
  let left = 0;
  const release = acquire(key, "adding the website's files");
  try {
    for (const item of saved.items) {
      if (item.status === "same") continue;
      if (!chosen.has(item.path)) {
        if (item.status !== "new") left += 1;
        continue;
      }
      const full = inside(root, item.target);
      if (existsSync(full)) replaced += 1;
      await fs.mkdir(path.dirname(full), { recursive: true });
      await fs.copyFile(inside(staged, item.path), full);
      written += 1;
      if (item.kind === "page") pages.push(item.target);
    }
    await fs.rm(path.join(root, REVIEW_DIR), { recursive: true, force: true });
  } finally {
    release();
  }
  return { name: saved.name, pages, files: written, replaced, left };
}

/** A new upload's id. */
export const newZipUpload = () => ({ id: randomBytes(12).toString("hex") });
