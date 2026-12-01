import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

// No server imports: kits:build (scripts/build-kit-previews.js) uses this without the env.

const DATA_FILE = /^[a-z0-9-]+\.json$/;
const IMAGE_FILE = /^[a-z0-9-]+\.(webp|jpe?g|png|svg)$/;

/**
 * Copies a kit's data files (kit.json → `data`, from data/ to content/data/, only those the site
 * doesn't have, so a page's loops have items) and its photos (images/ to assets/img/kit/<id>/,
 * which its pages name). Shared with kits:build, so the preview is what a site gets.
 */
export async function copyKitFiles(kit, siteDir) {
  for (const name of Array.isArray(kit.data) ? kit.data : []) {
    if (!DATA_FILE.test(name) || name === "navigation.json" || name === "scripts.json") continue;
    const target = path.join(siteDir, "content", "data", name);
    if (existsSync(target)) continue;
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(path.join(kit.dir, "data", name), target);
  }
  await copyKitChrome(kit, siteDir);
  const images = await fs.readdir(path.join(kit.dir, "images")).catch(() => []);
  if (!images.length) return;
  const into = path.join(siteDir, "assets", "img", "kit", kit.id);
  await fs.mkdir(into, { recursive: true });
  for (const name of images) if (IMAGE_FILE.test(name)) await fs.copyFile(path.join(kit.dir, "images", name), path.join(into, name));
}

/** A kit's own header and footer (partials/), as the site template's chrome.js requires of a designed pair. */
export const KIT_PARTIALS = ["header.html", "footer.html"];
export const DESIGNED_MARK = 'data-designed="claude"';

/**
 * Puts a kit's own header and footer (kits/<id>/partials/header.html, footer.html) in place of the
 * site's standard ones. They carry data-designed="claude", so the editor treats them like a header
 * and footer the AI designed (the menu, button, logo and copyright still come from the site's data;
 * site updates keep them). Only both together, only when each carries the mark, and never over a
 * header or footer the site already has designed or copied.
 */
async function copyKitChrome(kit, siteDir) {
  const texts = [];
  for (const name of KIT_PARTIALS) {
    const text = await fs.readFile(path.join(kit.dir, "partials", name), "utf8").catch(() => null);
    if (!text?.includes(DESIGNED_MARK)) return;
    texts.push(text);
  }
  for (const name of KIT_PARTIALS) {
    const current = await fs.readFile(path.join(siteDir, "templates", "partials", name), "utf8").catch(() => "");
    if (/\sdata-designed\s*=/.test(current)) return;
  }
  for (const [i, name] of KIT_PARTIALS.entries()) await fs.writeFile(path.join(siteDir, "templates", "partials", name), texts[i]);
}

const HEX = /^#[0-9a-f]{6}$/i;
const sameUrl = (a, b) => {
  const norm = (u) => (u === "/" ? "/" : u.replace(/\/index\.html?$/, "").replace(/\.html?$/, "").replace(/\/$/, ""));
  return norm(a) === norm(b);
};

/** A kit's own accent colour (kit.json → accent, "#rrggbb"), or null. */
export const kitAccent = (kit) => (typeof kit?.accent === "string" && HEX.test(kit.accent) ? kit.accent.toLowerCase() : null);

/**
 * A kit's own header button (kit.json → button: { label, url }), or null: a short label and the
 * address of one of the kit's pages, so the site check never finds it pointing nowhere.
 */
export function kitButton(kit) {
  const { label, url } = kit?.button ?? {};
  if (typeof label !== "string" || !label.trim() || label.length > 40 || typeof url !== "string") return null;
  if (!(Array.isArray(kit.pages) ? kit.pages : []).some((p) => typeof p?.url === "string" && sameUrl(p.url, url))) return null;
  return { label: label.trim(), url };
}

/** styles/main.css's --color-brand (the site's accent, which pages, header and footer use) set to `hex`. */
export async function writeAccent(siteDir, hex) {
  const file = path.join(siteDir, "styles", "main.css");
  const css = await fs.readFile(file, "utf8").catch(() => null);
  if (css && /--color-brand:\s*[^;]+;/.test(css)) await fs.writeFile(file, css.replace(/--color-brand:\s*[^;]+;/, `--color-brand: ${hex};`));
}

const PHOTO_PATH = /^\/assets\/img\/[\w./-]+$/;

/**
 * Puts the owner's own photos in place of a kit's: `photos` (site paths such as
 * /assets/img/uploads/shop.jpg, in the order the owner added them) take the kit's `photos` slots in
 * order, each replacing that slot's picture (assets/img/kit/<id>/<file>) wherever the site's pages
 * and data files use it. A data item whose image is swapped gets an empty `imageAlt`, since the old
 * description no longer matches. Photos that aren't there, or that aren't site paths, are skipped.
 * Resolves to how many pictures were replaced.
 */
export async function swapKitPhotos(kit, siteDir, photos, { pagesDir = "content/pages" } = {}) {
  const slots = Array.isArray(kit.photos) ? kit.photos : [];
  const swaps = [];
  for (const photo of Array.isArray(photos) ? photos : []) {
    if (swaps.length >= slots.length) break;
    if (typeof photo !== "string" || !PHOTO_PATH.test(photo) || photo.split("/").includes("..")) continue;
    if (!existsSync(path.join(siteDir, photo))) continue;
    swaps.push([`/assets/img/kit/${kit.id}/${slots[swaps.length].file}`, photo]);
  }
  if (!swaps.length) return 0;
  const replaced = new Set();
  const dataDir = path.join(siteDir, "content", "data");
  for (const name of await fs.readdir(path.join(siteDir, pagesDir)).catch(() => [])) {
    if (!name.endsWith(".md")) continue;
    const file = path.join(siteDir, pagesDir, name);
    const text = await fs.readFile(file, "utf8");
    let next = text;
    for (const [from, to] of swaps) if (next.includes(from)) (next = next.split(from).join(to)), replaced.add(from);
    if (next !== text) await fs.writeFile(file, next);
  }
  for (const name of await fs.readdir(dataDir).catch(() => [])) {
    if (!name.endsWith(".json")) continue;
    const file = path.join(dataDir, name);
    let data;
    try {
      data = JSON.parse(await fs.readFile(file, "utf8"));
    } catch {
      continue;
    }
    let changed = false;
    for (const item of Array.isArray(data?.items) ? data.items : []) {
      const swap = swaps.find(([from]) => item?.image === from);
      if (!swap) continue;
      item.image = swap[1];
      if ("imageAlt" in item) item.imageAlt = "";
      replaced.add(swap[0]);
      changed = true;
    }
    if (changed) await fs.writeFile(file, `${JSON.stringify(data, null, 2)}
`);
  }
  return replaced.size;
}
