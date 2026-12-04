import "./env.js";
import assert from "node:assert/strict";
import { describe, it } from "node:test";

const { COMMANDS } = await import("../src/commands.js");
const { LANGUAGES_REPORT, cleanLanguagesReport, languageCode, languageLabel } = await import("../src/languages.js");

const argv = (step) => step.args.slice(1);

describe("languages: input checks", () => {
  it("takes language codes like the site does, and nothing that could be a flag or a path", () => {
    for (const ok of ["fr", "de", "pt-BR", "zh-Hant"]) assert.equal(languageCode(ok), ok);
    assert.equal(languageCode(" es "), "es");
    for (const bad of ["", "--add=x", "../fr", "FR", "french", 3, null, undefined]) assert.throws(() => languageCode(bad), /language code/, String(bad));
  });

  it("takes a short name, never one that starts like a flag or holds markup", () => {
    assert.equal(languageLabel("Français"), "Français");
    assert.equal(languageLabel(""), null);
    assert.equal(languageLabel(undefined), null);
    for (const bad of ["-x", "<b>", "a\nb", "x".repeat(41), 5]) assert.throws(() => languageLabel(bad), /short name/, String(bad));
  });
});

describe("languages: commands", () => {
  it("adding a language runs translate.js --add, then saves the status", () => {
    const steps = COMMANDS["language-add"].steps({ code: "fr", label: "Français" });
    assert.deepEqual(argv(steps[0]), ["scripts/translate.js", "--add=fr", "--label=Français"].slice(1));
    assert.ok(steps[0].args[0].endsWith("scripts/translate.js"));
    assert.deepEqual(argv(steps[1]), ["--status", `--json=${LANGUAGES_REPORT}`]);
    assert.deepEqual(argv(COMMANDS["language-add"].steps({ code: "de" })[0]), ["--add=de"]);
    assert.throws(() => COMMANDS["language-add"].steps({ code: "--remove=fr" }));
  });

  it("translating calls the AI, for every missing page or one page, outdated ones on request", () => {
    const command = COMMANDS.translate;
    assert.equal(command.claude, true);
    assert.deepEqual(argv(command.steps({ code: "fr" })[0]), ["fr"]);
    assert.deepEqual(argv(command.steps({ code: "fr", update: true })[0]), ["fr", "--update"]);
    assert.deepEqual(argv(command.steps({ code: "fr", page: "content/pages/about.md" })[0]), ["fr", "content/pages/about.md"]);
    assert.throws(() => command.steps({ code: "fr", page: "../secrets.md" }));
    assert.throws(() => command.steps({ code: "fr", page: "--all" }));
    assert.equal(command.steps({ code: "fr" })[0].timeoutMs, 30 * 60 * 1000);
    assert.deepEqual(argv(command.steps({ code: "fr" })[1]), ["--status", `--json=${LANGUAGES_REPORT}`]);
  });

  it("removing and checking", () => {
    assert.deepEqual(argv(COMMANDS["language-remove"].steps({ code: "fr" })[0]), ["--remove=fr"]);
    assert.deepEqual(argv(COMMANDS["languages-status"].steps({})[0]), ["--status", `--json=${LANGUAGES_REPORT}`]);
    assert.ok(LANGUAGES_REPORT.startsWith(".git/"), "the report is never a change");
  });
});

describe("languages: the status report", () => {
  it("keeps only the fields the tab shows, with known statuses", () => {
    const report = cleanLanguagesReport({
      primary: { code: "en", label: "English", extra: 1 },
      languages: [{ code: "fr", label: "Français", pages: [{ file: "content/pages/about.md", url: "/about.html", title: "About", translation: "content/translations/fr/pages/about.md", status: "outdated", secret: "x" }, { status: "weird" }] }],
      orphans: [{ file: "content/translations/fr/pages/gone.md", lang: "fr" }],
    });
    assert.deepEqual(report.primary, { code: "en", label: "English" });
    assert.equal(report.languages[0].pages[0].status, "outdated");
    assert.equal(report.languages[0].pages[0].secret, undefined);
    assert.equal(report.languages[0].pages[1].status, "missing");
    assert.equal(report.orphans[0].lang, "fr");
    assert.deepEqual(report.languages[0].menu, { total: 0, translated: 0 }, "an older report has no menu figures");
    const withMenu = cleanLanguagesReport({ languages: [{ code: "fr", menu: { total: 5, translated: 9 }, pages: [] }] });
    assert.deepEqual(withMenu.languages[0].menu, { total: 5, translated: 5 });
    assert.equal(cleanLanguagesReport(null), null);
    assert.deepEqual(cleanLanguagesReport({}).languages, []);
  });
});

describe("languages: translating a page by hand", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { workspaceDir } = await import("../src/workspace.js");
  const { readTranslation, saveTranslation, sourceHash } = await import("../src/languages.js");
  const key = "aaaaaaaaaaaaaaaaaaaaaaaa/test-owner/hand-translation";
  const dir = workspaceDir(key);
  const page = "---\ntitle: About\n---\n<h1>About us</h1>\n";

  it("opens a page with no translation yet, saves one with the page's hash, and refuses a stale save", async () => {
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(path.join(dir, "content/pages"), { recursive: true });
    fs.writeFileSync(path.join(dir, "content/pages/about.md"), page);
    try {
      const empty = await readTranslation(key, "bn", "content/pages/about.md");
      assert.equal(empty.content, null);
      assert.equal(empty.version, "");
      assert.equal(empty.translation, "content/translations/bn/pages/about.md");
      assert.equal(empty.original, page);

      const saved = await saveTranslation(key, { code: "bn", file: "content/pages/about.md", content: "---\ntitle: আমাদের সম্পর্কে\n---\n<h1>আমাদের সম্পর্কে</h1>", version: "" });
      const written = fs.readFileSync(path.join(dir, "content/translations/bn/pages/about.md"), "utf8");
      assert.match(written, /title: আমাদের সম্পর্কে\nsourceHash: h[0-9a-f]{12}\n---/);
      assert.match(written, new RegExp(`sourceHash: ${sourceHash(page)}`), "the page as it is now");
      assert.ok(written.endsWith("</h1>\n"));
      assert.notEqual(saved.version, "");

      // Saving again over an older version is refused; with the current one it replaces the hash, not adds one.
      await assert.rejects(saveTranslation(key, { code: "bn", file: "content/pages/about.md", content: "---\ntitle: x\n---\nx", version: "" }), /changed since you opened it/);
      await saveTranslation(key, { code: "bn", file: "content/pages/about.md", content: written.replace("আমাদের সম্পর্কে</h1>", "আমরা</h1>"), version: saved.version });
      assert.equal(fs.readFileSync(path.join(dir, "content/translations/bn/pages/about.md"), "utf8").match(/sourceHash:/g).length, 1);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("refuses translations of translations, paths out of the site, bad codes and pages without settings", async () => {
    await assert.rejects(readTranslation(key, "bn", "content/translations/fr/pages/about.md"), /Pick a page/);
    await assert.rejects(readTranslation(key, "bn", "content/../site.config.json"), /Pick a page/);
    await assert.rejects(readTranslation(key, "../x", "content/pages/about.md"), /language code/);
    await assert.rejects(saveTranslation(key, { code: "bn", file: "content/pages/about.md", content: "<h1>no settings</h1>", version: "" }), /settings at the top/);
  });
});

describe("languages: showing and hiding", () => {
  it("runs translate.js --show / --hide, then saves the status", () => {
    assert.deepEqual(argv(COMMANDS["language-hide"].steps({ code: "bn" })[0]), ["--hide=bn"]);
    assert.deepEqual(argv(COMMANDS["language-show"].steps({ code: "bn" })[0]), ["--show=bn"]);
    assert.throws(() => COMMANDS["language-hide"].steps({ code: "--x" }));
  });

  it("the report carries a language's hidden flag and its shared wording", () => {
    const report = cleanLanguagesReport({ languages: [{ code: "bn", hidden: true, data: [{ name: "copy", file: "content/data/copy.json", status: "outdated" }], pages: [] }] });
    assert.equal(report.languages[0].hidden, true);
    assert.deepEqual(report.languages[0].data, [{ name: "copy", file: "content/data/copy.json", status: "outdated" }]);
  });
});

describe("languages: the language menu", () => {
  it("shows or leaves out the menu, and remembers or not, as separate argv entries", () => {
    assert.deepEqual(argv(COMMANDS["language-menu"].steps({ show: false })[0]), ["--menu=off"]);
    assert.deepEqual(argv(COMMANDS["language-menu"].steps({ show: true, remember: true })[0]), ["--menu=on", "--remember=on"]);
    assert.deepEqual(argv(COMMANDS["language-menu"].steps({ remember: false })[0]), ["--remember=off"]);
    assert.throws(() => COMMANDS["language-menu"].steps({ show: "yes" }), /show or remember/);
    assert.throws(() => COMMANDS["language-menu"].steps({}), /show or remember/);
  });

  it("the report carries the menu settings, none for older copies", () => {
    assert.deepEqual(cleanLanguagesReport({ menu: { show: false, remember: true, extra: 1 }, languages: [] }).menu, { show: false, remember: true });
    assert.equal(cleanLanguagesReport({ languages: [] }).menu, null);
  });
});

describe("languages: an out-of-date status", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { workspaceDir } = await import("../src/workspace.js");
  const { readLanguages, LANGUAGES_REPORT } = await import("../src/languages.js");
  const key = "aaaaaaaaaaaaaaaaaaaaaaaa/test-owner/stale-report";
  const dir = workspaceDir(key);
  const ago = (s) => new Date(Date.now() - s * 1000);

  it("is stale once the tools, the settings or a page changed after it was made", async () => {
    fs.rmSync(dir, { recursive: true, force: true });
    for (const d of ["scripts", ".git", "content/pages"]) fs.mkdirSync(path.join(dir, d), { recursive: true });
    const write = (rel, text, at) => {
      fs.writeFileSync(path.join(dir, rel), text);
      fs.utimesSync(path.join(dir, rel), at, at);
    };
    try {
      write("scripts/translate.js", "", ago(100));
      write("site.config.json", "{}", ago(100));
      write("content/pages/home.md", "x", ago(100));
      write(LANGUAGES_REPORT, JSON.stringify({ languages: [] }), ago(50));
      assert.equal((await readLanguages(key)).stale, false, "nothing changed since");

      write("scripts/translate.js", "// newer, from a site update", ago(10));
      assert.equal((await readLanguages(key)).stale, true, "a site update brought newer tools");

      write(LANGUAGES_REPORT, JSON.stringify({ languages: [] }), ago(5));
      assert.equal((await readLanguages(key)).stale, false);
      write("content/pages/home.md", "edited", ago(1));
      assert.equal((await readLanguages(key)).stale, true, "a page changed");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("languages: Google's free translator switch", () => {
  it("reads and writes site.config.json → googleTranslate, keeping the rest, only when base.html supports it", async () => {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const { workspaceDir } = await import("../src/workspace.js");
    const { readGoogleTranslate, setGoogleTranslate } = await import("../src/languages.js");
    const key = "aaaaaaaaaaaaaaaaaaaaaaaa/test/google-switch";
    const dir = workspaceDir(key);
    await fs.rm(dir, { recursive: true, force: true });
    await fs.mkdir(path.join(dir, "templates/partials"), { recursive: true });
    await fs.writeFile(path.join(dir, "site.config.json"), '{\r\n  "name": "Shop",\r\n  "language": "en"\r\n}\r\n');
    try {
      // An older base.html: not supported, and turning it on is refused.
      await fs.writeFile(path.join(dir, "templates/partials/base.html"), "<body></body>");
      assert.deepEqual(await readGoogleTranslate(key), { supported: false, on: false });
      await assert.rejects(setGoogleTranslate(key, true), /site update/);

      await fs.writeFile(path.join(dir, "templates/partials/base.html"), "{{# if site.googleTranslate }}{{> google-translate }}{{/ if }}");
      assert.deepEqual(await setGoogleTranslate(key, true), { supported: true, on: true });
      const on = await fs.readFile(path.join(dir, "site.config.json"), "utf8");
      assert.deepEqual(JSON.parse(on), { name: "Shop", language: "en", googleTranslate: true });
      assert.ok(on.includes("\r\n"), "keeps the file's line endings");

      assert.deepEqual(await setGoogleTranslate(key, false), { supported: true, on: false });
      assert.deepEqual(JSON.parse(await fs.readFile(path.join(dir, "site.config.json"), "utf8")), { name: "Shop", language: "en" });
      await assert.rejects(setGoogleTranslate(key, "yes"), /on or off/);
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});

describe("languages: saving a large translation", () => {
  it("gets the 10mb JSON limit, not the default 100kb", async () => {
    const fs = await import("node:fs/promises");
    const source = await fs.readFile(new URL("../src/index.js", import.meta.url), "utf8");
    const match = source.match(/^const LARGE_JSON_PATH = (\/.*\/);$/m);
    assert.ok(match, "index.js still defines LARGE_JSON_PATH");
    const pattern = eval(match[1]);
    assert.ok(pattern.test("/api/workspaces/me/site/languages/page"));
    assert.ok(pattern.test("/api/workspaces/me/site/proposal/apply"));
    assert.ok(!pattern.test("/api/workspaces/me/site/languages"));
  });
});
