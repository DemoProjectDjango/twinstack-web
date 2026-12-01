// Builds each starter kit's preview: the kit applied to a copy of the site template with sample
// business details, built by the template's own build.js and checked by its check.js, into
// server/kits/<id>/preview/ (committed: the server only serves it, at /api/kit-preview/<id>/).
// Run after changing a kit or the template:  npm --prefix server run kits:build
// The template is the local twinstack-site checkout beside this repo (with node_modules), or
// TWINSTACK_SITE_DIR.
import { execFileSync, spawn } from "node:child_process";
import http from "node:http";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { withDescription } from "../src/kit-text.js";
import { copyKitFiles, kitAccent, kitButton, writeAccent } from "../src/kit-files.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const KITS_DIR = path.resolve(here, "../kits");
const TEMPLATE = process.env.TWINSTACK_SITE_DIR || path.resolve(here, "../../../twinstack-site");
const SKIP = new Set(["node_modules", "dist", ".git", ".env"]);

// What a visitor of the preview sees in place of the owner's details.
const SAMPLE = {
  name: "Your Business",
  description: "A short sentence about what your business does goes here.",
  contact: { email: "hello@yourbusiness.com", phone: "+1 555 0100", address: "123 Main Street, Your Town", hours: "Mon–Fri 9am–5pm" },
};

// Chrome for the gallery thumbnails (CHROME_PATH, else the usual places).
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/snap/bin/chromium",
].find((c) => c && existsSync(c));

// The thumbnail waits for the page's load event and its fonts (at most this long), then a moment more.
const LOAD_TIMEOUT_MS = 15000;
const SETTLE_MS = 400;
// Templates built at the same time (each has its own copy of the template and its own Chrome).
const CONCURRENCY = Math.max(1, Number(process.env.KITS_CONCURRENCY) || 3);

const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };

/**
 * preview/thumbnail.png: the top of the kit's homepage at 1280×800, saved at half size (640×400),
 * the picture on its gallery card. The preview is served at its own base path for the shot.
 */
async function thumbnail(kitId, previewDir) {
  const base = `/api/kit-preview/${kitId}`;
  const server = http.createServer(async (req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (!p.startsWith(base)) return res.writeHead(404).end();
    p = p.slice(base.length) || "/";
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(previewDir, p);
    if (!file.startsWith(previewDir)) return res.writeHead(404).end();
    const data = await fs.readFile(file).catch(() => null);
    if (!data) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(data);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), "kit-chrome-"));
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const wsUrl = await new Promise((resolve, reject) => {
      let text = "";
      chrome.stderr.on("data", (d) => {
        text += d;
        const m = /DevTools listening on (ws:\/\/\S+)/.exec(text);
        if (m) resolve(m[1]);
      });
      chrome.on("exit", () => reject(new Error("Chrome closed before it started")));
      setTimeout(() => reject(new Error("Chrome didn't start")), 20000);
    });
    const browser = new WebSocket(wsUrl);
    await new Promise((r, j) => ((browser.onopen = r), (browser.onerror = j)));
    let id = 0;
    const waiting = new Map();
    // Page events by name (flat sessions send them with their sessionId).
    const listeners = new Map();
    browser.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.method && listeners.has(m.method)) listeners.get(m.method)(m);
      if (m.id && waiting.has(m.id)) {
        const { resolve, reject } = waiting.get(m.id);
        waiting.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      }
    };
    const send = (method, params = {}, sessionId) =>
      new Promise((resolve, reject) => {
        waiting.set(++id, { resolve, reject });
        browser.send(JSON.stringify({ id, method, params, ...(sessionId && { sessionId }) }));
      });
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }, sessionId);
    await send("Page.enable", {}, sessionId);
    // Wait for the page's load event (styles and images in), at most LOAD_TIMEOUT_MS.
    const loaded = new Promise((resolve) => {
      const timer = setTimeout(resolve, LOAD_TIMEOUT_MS);
      listeners.set("Page.loadEventFired", (m) => {
        if (m.sessionId !== sessionId) return;
        clearTimeout(timer);
        resolve();
      });
    });
    await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}${base}/` }, sessionId);
    await loaded;
    // Then for its web fonts, and a moment for anything the page's script does on load.
    await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true, timeout: LOAD_TIMEOUT_MS }, sessionId).catch(() => {});
    await new Promise((r) => setTimeout(r, SETTLE_MS));
    const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1280, height: 800, scale: 0.5 } }, sessionId);
    await fs.writeFile(path.join(previewDir, "thumbnail.png"), Buffer.from(shot.data, "base64"));
    browser.close();
  } finally {
    chrome.kill();
    server.close();
    await fs.rm(profile, { recursive: true, force: true }).catch(() => {});
  }
}

if (!existsSync(path.join(TEMPLATE, "scripts/build.js")) || !existsSync(path.join(TEMPLATE, "node_modules"))) {
  console.error(`No site template with node_modules at ${TEMPLATE}. Set TWINSTACK_SITE_DIR.`);
  process.exit(1);
}

// The template's commit, and whether it had changes not committed yet (a preview of those can't
// be matched to a commit, so it counts as out of date).
const git = (...args) => execFileSync("git", args, { cwd: TEMPLATE, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
let TEMPLATE_COMMIT = null;
let TEMPLATE_DIRTY = false;
try {
  TEMPLATE_COMMIT = git("rev-parse", "HEAD");
  // Documentation (markdown outside content/, such as CLAUDE.md) can't change a build, so it doesn't count.
  TEMPLATE_DIRTY = git("status", "--porcelain")
    .split("\n")
    .map((line) => line.slice(3).trim().replace(/^"|"$/g, ""))
    .some((file) => file && !(file.endsWith(".md") && !file.startsWith("content/")));
} catch {
  console.warn("  ! The template isn't a git checkout: previews can't be matched to a template version.");
}
if (TEMPLATE_DIRTY) console.warn("  ! The template has uncommitted changes: commit them and build again before committing previews.");

/** Builds one template's preview, thumbnail and built-from.json. Resolves to whether it worked. */
async function buildKit(name) {
  const kitDir = path.join(KITS_DIR, name);
  let work = null;
  try {
    // Inside the try: a broken kit.json fails this template only, not the whole run.
    const kit = JSON.parse(await fs.readFile(path.join(kitDir, "kit.json"), "utf8"));
    if (kit.id !== name || !Array.isArray(kit.pages)) throw new Error("kit.json's id must match its folder, with a pages list");
    work = await fs.mkdtemp(path.join(os.tmpdir(), `kit-${name}-`));
    await fs.cp(TEMPLATE, work, { recursive: true, filter: (src) => !SKIP.has(path.basename(src)) });
    await fs.symlink(path.join(TEMPLATE, "node_modules"), path.join(work, "node_modules"), "junction");

    const configFile = path.join(work, "site.config.json");
    const config = JSON.parse(await fs.readFile(configFile, "utf8"));
    const pagesDir = config.collections.pages.dir;
    for (const name of await fs.readdir(path.join(work, pagesDir)).catch(() => [])) await fs.rm(path.join(work, pagesDir, name));
    await fs.mkdir(path.join(work, pagesDir), { recursive: true });
    for (const page of kit.pages) {
      const source = await fs.readFile(path.join(kitDir, "pages", page.file), "utf8");
      await fs.writeFile(path.join(work, pagesDir, page.file), page.url === "/" ? withDescription(source, kit.sample?.description ?? SAMPLE.description) : source);
    }
    await copyKitFiles({ ...kit, dir: kitDir }, work);
    // A kit may name its own sample organisation (kit.json → sample: name, description).
    const sample = { ...SAMPLE, ...(kit.sample ?? {}) };
    Object.assign(config, { name: sample.name, shortName: sample.name, description: sample.description });
    config.brand = { ...config.brand, logoText: sample.name };
    config.contact = { ...config.contact, ...SAMPLE.contact };
    await fs.writeFile(configFile, JSON.stringify(config, null, 2));

    // The menu as a new site from the kit gets it: the kit's menu pages, no template sample links.
    const navFile = path.join(work, "content/data/navigation.json");
    const nav = JSON.parse(await fs.readFile(navFile, "utf8"));
    nav.header.items = kit.pages.filter((p) => p.menu).map((p) => ({ label: p.title, url: p.url }));
    // The kit's own button and accent colour, as a new site from it starts (setup-build.js's applyKitLook).
    const button = kitButton(kit);
    if (button) nav.header.cta = button;
    const accent = kitAccent(kit);
    if (accent) await writeAccent(work, accent);
    nav.footer = (nav.footer ?? []).map((column) => ({ ...column, links: (column.links ?? []).filter((l) => l.url !== "/rss.xml") }));
    await fs.writeFile(navFile, JSON.stringify(nav, null, 2));

    const env = { ...process.env, BASE_PATH: `/api/kit-preview/${kit.id}`, SITE_URL: "" };
    const run = (script) => execFileSync(process.execPath, [script], { cwd: work, env, encoding: "utf8", stdio: "pipe" });
    run("scripts/build.js");
    const check = run("scripts/check.js");
    if (/^\s*error\s/m.test(check)) throw new Error(`the site check failed:\n${check}`);
    // Warnings too: a template should start a site with nothing to fix.
    if (/^\s*warning\s/m.test(check)) throw new Error(`the site check has warnings:\n${check}`);

    const out = path.join(kitDir, "preview");
    await fs.rm(out, { recursive: true, force: true });
    await fs.cp(path.join(work, "dist"), out, { recursive: true });
    if (CHROME) await thumbnail(kit.id, out);
    else console.warn(`  ! No Chrome found (set CHROME_PATH): ${kit.id} has no gallery thumbnail.`);
    // Which template commit the preview shows (outside preview/, which is public): the kit test
    // fails once the local template has moved on, so a template change can't leave it stale.
    await fs.writeFile(path.join(kitDir, "built-from.json"), `${JSON.stringify({ template: TEMPLATE_COMMIT, uncommitted: TEMPLATE_DIRTY }, null, 2)}\n`);
    console.log(`✔ ${kit.id}: preview built (${kit.pages.length} pages${CHROME ? ", thumbnail" : ""})`);
    return true;
  } catch (err) {
    console.error(`✖ ${name}: ${err.message}`);
    return false;
  } finally {
    if (work) await fs.rm(work, { recursive: true, force: true }).catch(() => {});
  }
}

// Every folder in server/kits/ is a template; CONCURRENCY of them build at once.
const names = (await fs.readdir(KITS_DIR, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
const queue = [...names];
const results = [];
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length) results.push(await buildKit(queue.shift()));
  }),
);
console.log(`${results.filter(Boolean).length} of ${names.length} template${names.length === 1 ? "" : "s"} built.`);
process.exit(results.every(Boolean) ? 0 : 1);
