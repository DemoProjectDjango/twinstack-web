import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { contentVersion, inside, readText } from "./site-files.js";
import { WorkspaceError, acquire, workspaceDir } from "./workspace.js";

// Multilingual sites: the site's scripts/translate.js (twinstack-site's lib/i18n.js) adds languages
// and translates pages; every languages command ends by writing the site's translation status here,
// which the Languages tab reads (readLanguages). Inside .git, so it's never a change.
export const LANGUAGES_SCRIPT = "scripts/translate.js";
export const LANGUAGES_REPORT = ".git/twinstack-languages.json";

// Same rule as the site's isLanguageCode: "fr", "pt-BR", "zh-Hant".
const CODE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$/;
const STATUSES = new Set(["translated", "outdated", "missing"]);

/** A language code from a request, checked; throws a 400 otherwise. */
export function languageCode(value) {
  const code = typeof value === "string" ? value.trim() : "";
  if (!CODE.test(code)) throw new WorkspaceError("Pick a language code like fr, de, es or pt-BR.", 400);
  return code;
}

/** A language's display name from a request (optional), checked. */
export function languageLabel(value) {
  if (value === undefined || value === null || value === "") return null;
  const label = typeof value === "string" ? value.trim() : "";
  if (!label || label.length > 40 || /[\n\r<>]/.test(label) || label.startsWith("-")) {
    throw new WorkspaceError("Give the language a short name (at most 40 characters).", 400);
  }
  return label;
}

const text = (value, max = 300) => (typeof value === "string" ? value.slice(0, max) : "");

/** The report translate.js --status --json wrote, kept to the fields the tab shows. */
export function cleanLanguagesReport(raw) {
  if (!raw || typeof raw !== "object") return null;
  const primary = raw.primary && typeof raw.primary === "object" ? { code: text(raw.primary.code, 20), label: text(raw.primary.label, 60) } : null;
  const count = (value) => (Number.isInteger(value) && value >= 0 ? Math.min(value, 10_000) : 0);
  const languages = (Array.isArray(raw.languages) ? raw.languages : []).slice(0, 50).map((language) => ({
    code: text(language?.code, 20),
    label: text(language?.label, 60),
    // The menu's wording: how many labels have this language's words (older copies' reports have none).
    menu: { total: count(language?.menu?.total), translated: Math.min(count(language?.menu?.translated), count(language?.menu?.total)) },
    // Shown in previews only (site.config.json → languages[].hidden).
    hidden: language?.hidden === true,
    // The shared wording in content/data, file by file (older copies' reports have none).
    data: (Array.isArray(language?.data) ? language.data : []).slice(0, 100).map((d) => ({
      name: text(d?.name, 80),
      file: text(d?.file),
      status: STATUSES.has(d?.status) ? d.status : "missing",
    })),
    pages: (Array.isArray(language?.pages) ? language.pages : []).slice(0, 2000).map((page) => ({
      file: text(page?.file),
      url: text(page?.url),
      title: text(page?.title),
      translation: text(page?.translation),
      status: STATUSES.has(page?.status) ? page.status : "missing",
    })),
  }));
  const orphans = (Array.isArray(raw.orphans) ? raw.orphans : []).slice(0, 200).map((o) => ({ file: text(o?.file), lang: text(o?.lang, 20) }));
  // The language menu's settings (older copies' reports have none: the menu then shows on translated pages).
  const menu = raw.menu && typeof raw.menu === "object" ? { show: raw.menu.show !== false, remember: raw.menu.remember === true } : null;
  return { primary, menu, languages, orphans };
}

/**
 * What the Languages tab shows: whether the site's copy can translate (`available`; older copies
 * need the template update first) and the last status report, or null before the first one.
 */
export async function readLanguages(key) {
  const dir = workspaceDir(key);
  const available = existsSync(path.join(dir, LANGUAGES_SCRIPT));
  const google = await readGoogleTranslate(key);
  if (!available) return { available, report: null, google };
  let report = null;
  let stale = false;
  try {
    const reportPath = path.join(dir, LANGUAGES_REPORT);
    report = cleanLanguagesReport(JSON.parse(await fs.readFile(reportPath, "utf8")));
    // Out of date when the site's tools were updated (a site update brings a newer translate.js),
    // its settings changed, or a page or translation changed since: the tab then works it out again.
    const madeAt = (await fs.stat(reportPath)).mtimeMs;
    stale = (await newestChange(dir, madeAt)) > madeAt;
  } catch {
    report = null;
  }
  return { available, report, stale, google };
}

const WATCHED = [LANGUAGES_SCRIPT, "scripts/lib/i18n.js", "scripts/lib/content.js", "site.config.json"];
const MAX_WALK = 5000;

/** The newest change among the files the status is made from, stopping as soon as one is newer than `than`. */
async function newestChange(dir, than) {
  let newest = 0;
  for (const file of WATCHED) {
    const time = await fs.stat(path.join(dir, file)).then((s) => s.mtimeMs, () => 0);
    if (time > than) return time;
    newest = Math.max(newest, time);
  }
  // Pages, translations and shared wording under content/.
  const queue = [path.join(dir, "content")];
  let seen = 0;
  while (queue.length && seen < MAX_WALK) {
    const folder = queue.pop();
    const entries = await fs.readdir(folder, { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      if (++seen > MAX_WALK) break;
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) queue.push(full);
      else if (/\.(md|json)$/.test(entry.name)) {
        const time = await fs.stat(full).then((s) => s.mtimeMs, () => 0);
        if (time > than) return time;
        newest = Math.max(newest, time);
      }
    }
  }
  return newest;
}

/* ------------------------------------------------------------- translating by hand */

const PAGE = /^content\/(?!translations\/)[\w./-]+\.md$/;
const MAX_BYTES = 512 * 1024;

/** The site's own hash of a page's file (twinstack-site's sourceHash in lib/i18n.js): its translation records it. */
export const sourceHash = (text) => `h${createHash("sha256").update(String(text).replace(/\r\n/g, "\n")).digest("hex").slice(0, 12)}`;

/** A page (content/…/x.md, never a translation) and where its translation into `code` lives. */
function translationFiles(key, code, file) {
  const lang = languageCode(code);
  if (typeof file !== "string" || !PAGE.test(file) || file.split("/").includes("..")) throw new WorkspaceError("Pick a page: a .md file under content/.", 400);
  const translation = `content/translations/${lang}/${file.slice("content/".length)}`;
  const dir = workspaceDir(key);
  return { file, translation, source: inside(dir, file), target: inside(dir, translation) };
}

/**
 * One page and its translation, for writing the translation by hand: `original` (the page's file),
 * `content` (the translation, or null when there's none yet) and `version` (of the translation, ""
 * when there's none), which a save must bring back.
 */
export async function readTranslation(key, code, file) {
  const where = translationFiles(key, code, file);
  const original = await readText(where.source);
  if (original === null) throw new WorkspaceError(`${file} doesn't exist.`, 404);
  const content = await readText(where.target);
  return { file, translation: where.translation, original, content, version: content === null ? "" : contentVersion(content) };
}

/**
 * Saves a translation the owner wrote. It records the page's current hash (`sourceHash`), so the
 * page counts as translated until the page itself changes. Refused when the translation changed
 * since it was opened (`version`).
 */
export async function saveTranslation(key, { code, file, content, version }) {
  if (typeof content !== "string" || !content.trim() || Buffer.byteLength(content) > MAX_BYTES) throw new WorkspaceError("The translation is empty or too large.", 400);
  if (typeof version !== "string") throw new WorkspaceError("Reload the page, then save again.", 400);
  const where = translationFiles(key, code, file);
  let text = content.replace(/\r\n/g, "\n");
  if (!/^---\n[\s\S]*?\n---(\n|$)/.test(text)) throw new WorkspaceError("Keep the settings at the top of the page (between the --- lines).", 400);
  const release = acquire(key, `saving the translation of ${file}`);
  try {
    const original = await readText(where.source);
    if (original === null) throw new WorkspaceError(`${file} no longer exists.`, 409);
    const current = await readText(where.target);
    if ((current === null ? "" : contentVersion(current)) !== version) {
      throw new WorkspaceError("This translation changed since you opened it. Copy your text, reload and save again.", 409);
    }
    // sourceHash: the page as it is now. Replaced when there, else added as the last setting.
    const hash = `sourceHash: ${sourceHash(original)}`;
    const end = text.indexOf("\n---", 3);
    const head = text.slice(0, end);
    text = /^sourceHash:.*$/m.test(head) ? head.replace(/^sourceHash:.*$/m, hash) + text.slice(end) : `${head}\n${hash}${text.slice(end)}`;
    await fs.mkdir(path.dirname(where.target), { recursive: true });
    await fs.writeFile(where.target, text.endsWith("\n") ? text : `${text}\n`);
  } finally {
    release();
  }
  return readTranslation(key, code, file);
}

/* ------------------------------------------------------------- Google's free translator */

// site.config.json → googleTranslate: the template's base.html then adds Google's website
// translator (templates/partials/google-translate.html). Copies whose base.html predates it
// don't read the key (`supported`), and need the site update first.
const GOOGLE_MARKER = "site.googleTranslate";

/** Whether the copy supports Google's translator, and whether it's on. */
export async function readGoogleTranslate(key) {
  const dir = workspaceDir(key);
  const base = (await readText(path.join(dir, "templates/partials/base.html"))) ?? "";
  let on = false;
  try {
    on = JSON.parse(await fs.readFile(path.join(dir, "site.config.json"), "utf8")).googleTranslate === true;
  } catch {
    on = false;
  }
  return { supported: base.includes(GOOGLE_MARKER), on };
}

/** Turns Google's translator on or off, keeping the rest of site.config.json as it is. */
export async function setGoogleTranslate(key, on) {
  if (typeof on !== "boolean") throw new WorkspaceError("Say whether to turn it on or off.", 400);
  if (!(await readGoogleTranslate(key)).supported) throw new WorkspaceError("Your site needs the latest site update first.", 409);
  const file = path.join(workspaceDir(key), "site.config.json");
  const release = acquire(key, "saving site.config.json");
  try {
    const raw = await fs.readFile(file, "utf8");
    const data = JSON.parse(raw);
    if (on) data.googleTranslate = true;
    else if ("googleTranslate" in data) delete data.googleTranslate;
    else return readGoogleTranslate(key);
    const newline = raw.includes("\r\n") ? "\r\n" : "\n";
    await fs.writeFile(file, `${JSON.stringify(data, null, 2)}\n`.replace(/\n/g, newline));
  } finally {
    release();
  }
  return readGoogleTranslate(key);
}
