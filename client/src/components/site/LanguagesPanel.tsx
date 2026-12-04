"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { api, workspacePath } from "@/lib/site-api";
import { confirmModal } from "@/lib/confirm";
import { pairTexts, textsOf, withTexts } from "@/lib/translation-texts";
import { useSite } from "./site-context";
import { Badge, Button, ErrorText, Field, Notice, ScreenHeader, Section, inputClass } from "./ui";

type PageStatus = "translated" | "outdated" | "missing";
type LanguageReport = {
  code: string;
  label: string;
  /** The menu's wording in this language: labels with a translation, of all. */
  menu: { total: number; translated: number };
  /** Kept and translated, but only in previews: visitors don't see it. */
  hidden?: boolean;
  /** The shared wording in content/data, file by file. */
  data?: { name: string; file: string; status: PageStatus }[];
  pages: { file: string; url: string; title: string; translation: string; status: PageStatus }[];
};
type Report = {
  primary: { code: string; label: string } | null;
  /** The language menu on the site; null for copies too old to have the settings. */
  menu?: { show: boolean; remember: boolean } | null;
  languages: LanguageReport[];
  orphans: { file: string; lang: string }[];
};
/** `stale`: the site's tools, settings or pages changed after the report was made (a site update, say). */
/** `google`: Google's free website translator (site.config.json → googleTranslate); missing from older servers. */
type Languages = { available: boolean; report: Report | null; stale?: boolean; google?: { supported: boolean; on: boolean } };

// Common choices; any other code can be typed.
const SUGGESTED = [
  ["fr", "French"],
  ["es", "Spanish"],
  ["de", "German"],
  ["it", "Italian"],
  ["pt", "Portuguese"],
  ["nl", "Dutch"],
  ["pl", "Polish"],
  ["ar", "Arabic"],
  ["bn", "Bengali"],
  ["hi", "Hindi"],
  ["zh", "Chinese"],
  ["ja", "Japanese"],
] as const;

const STATUS_WORDS: Record<PageStatus, string> = {
  translated: "Translated",
  outdated: "Changed since, needs updating",
  missing: "Not translated yet",
};

const STATUS_TONE: Record<PageStatus, string> = {
  translated: "text-emerald-700 dark:text-emerald-400",
  outdated: "text-amber-700 dark:text-amber-400",
  missing: "text-zinc-500",
};

/** Its own name for a language ("Français"), else the code. */
function ownName(code: string) {
  try {
    const name = new Intl.DisplayNames([code], { type: "language" }).of(code);
    return name && name !== code ? name.charAt(0).toLocaleUpperCase(code) + name.slice(1) : code;
  } catch {
    return code;
  }
}

export function LanguagesPanel() {
  const { owner, repo, busy, run, version, overview, refresh } = useSite();
  const [googleSaving, setGoogleSaving] = useState(false);
  const [data, setData] = useState<Languages | null>(null);
  const [error, setError] = useState<unknown>(null);
  // The language picked in the form; null until the owner picks one (then the first one the site doesn't have).
  const [picked, setPicked] = useState<string | null>(null);
  const [label, setLabel] = useState("");
  const asked = useRef(false);

  useEffect(() => {
    let cancelled = false;
    api<Languages>(workspacePath(owner, repo, "/languages"))
      .then((next) => !cancelled && setData(next))
      .catch((err) => !cancelled && setError(err));
    return () => {
      cancelled = true;
    };
  }, [owner, repo, version]);

  // No report yet, or one made before the site's tools or pages changed: work it out again, once
  // per visit to this screen (no AI, no credits).
  useEffect(() => {
    if (data?.available && (!data.report || data.stale) && !busy && !asked.current) {
      asked.current = true;
      void run("languages-status");
    }
  }, [data, busy, run]);

  const report = data?.report ?? null;
  const taken = useMemo(() => new Set([report?.primary?.code, ...(report?.languages.map((l) => l.code) ?? [])]), [report]);
  const available = SUGGESTED.filter(([c]) => !taken.has(c));
  // A suggestion the site has since added falls back to the next one it doesn't have.
  const code = picked === null || (taken.has(picked) && SUGGESTED.some(([c]) => c === picked)) ? (available[0]?.[0] ?? "") : picked;
  const setCode = setPicked;

  if (overview && overview.features.languages === false) {
    return (
      <div className="space-y-6">
        <ScreenHeader title="Languages" description="Show your site in more than one language." />
        <Notice tone="warning">Your site needs the latest site tools for this. Install the site update on Edit site first, then come back here.</Notice>
      </div>
    );
  }

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const clean = code.trim();
    if (!clean) return;
    if (await run("language-add", { code: clean, ...(label.trim() && { label: label.trim() }) })) {
      setLabel("");
      setPicked(null);
    }
  }

  async function remove(language: LanguageReport) {
    const ok = await confirmModal(
      `${language.label} leaves your site and its language menu, and its pages are no longer published. Its translations are kept, so adding ${language.label} again brings them back. To keep working on it without visitors seeing it, untick it under "Shown to visitors" instead.`,
      { title: `Remove ${language.label}?`, confirmLabel: `Remove ${language.label}`, danger: true },
    );
    if (ok) await run("language-remove", { code: language.code });
  }

  const disabled = busy || !data;

  async function setGoogle(on: boolean) {
    setGoogleSaving(true);
    setError(null);
    try {
      const google = await api<{ supported: boolean; on: boolean }>(workspacePath(owner, repo, "/languages/google"), { method: "PUT", body: { on } });
      setData((d) => (d ? { ...d, google } : d));
      await refresh();
    } catch (err) {
      setError(err);
    } finally {
      setGoogleSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <ScreenHeader
        title="Languages"
        description={
          <>
            Show your site in more than one language. The AI translates each page and keeps its design, links and pictures; each language gets its own addresses
            (like <span className="font-mono">/fr/about.html</span>), a language switch at the top of the page, and tells Google about the others.
          </>
        }
      />
      <ErrorText error={error} />

      <Section
        title="Your site's languages"
        description={report?.primary ? `Your site is written in ${report.primary.label}. Add the languages you'd like visitors to choose from.` : undefined}
      >
        {report && report.languages.length === 0 && <p className="text-sm text-zinc-500">Only {report.primary?.label ?? "one language"} so far.</p>}
        <form onSubmit={add} className="flex flex-wrap items-end gap-3 pb-5" data-testid="add-language">
          <Field label="Add a language">
            <select value={SUGGESTED.some(([c]) => c === code) ? code : "other"} onChange={(e) => setCode(e.target.value === "other" ? "" : e.target.value)} className={inputClass} disabled={disabled}>
              {available.map(([c, english]) => (
                <option key={c} value={c}>
                  {ownName(c)} ({english})
                </option>
              ))}
              <option value="other">Another language…</option>
            </select>
          </Field>
          {!SUGGESTED.some(([c]) => c === code) && (
            <Field label="Language code">
              <input value={code} onChange={(e) => setCode(e.target.value)} className={`${inputClass} w-32 font-mono`} placeholder="sv, tr, pt-BR" disabled={disabled} />
            </Field>
          )}
          <Field label="Name visitors see">
            <input value={label} onChange={(e) => setLabel(e.target.value)} className={`${inputClass} w-44`} placeholder={code ? ownName(code) : ""} maxLength={40} disabled={disabled} />
          </Field>
          <Button type="submit" variant="primary" disabled={disabled || !code.trim() || taken.has(code.trim())}>
            Add language
          </Button>
        </form>
        {report && report.languages.length > 0 && (
          <div role="group" aria-labelledby="shown-to-visitors" className="space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p id="shown-to-visitors" className="text-sm font-medium">Shown to visitors</p>
            <p className="text-sm text-zinc-500">
              A language you add stays on your site until you remove it. Untick one to keep working on it: it stays in your preview but visitors don&apos;t see it.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li className="flex items-center gap-2 text-sm text-zinc-500">
                <input type="checkbox" checked disabled aria-label={`${report.primary?.label ?? "Your site's language"}, always shown`} />
                <span>{report.primary?.label} (your site&apos;s language)</span>
              </li>
              {report.languages.map((l) => (
                <li key={l.code}>
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!l.hidden}
                      disabled={disabled}
                      onChange={(e) => run(e.target.checked ? "language-show" : "language-hide", { code: l.code })}
                    />
                    <span lang={l.code}>{l.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {report && report.languages.length > 0 && (
        <Section title="Language menu on your site" description="The menu at the top of the page where visitors choose a language.">
          {report.menu ? (
            <div className="space-y-3" data-testid="language-menu">
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" className="mt-1" checked={report.menu.show} disabled={disabled} onChange={(e) => run("language-menu", { show: e.target.checked })} />
                <span>
                  <span className="block text-sm font-medium">Show the language menu</span>
                  <span className="block text-sm text-zinc-500">
                    On every page of your site. Turn it off to remove the language section from the top of your pages: the pages in each language stay published, and
                    Google still finds them.
                  </span>
                </span>
              </label>
              <label className={`flex cursor-pointer items-start gap-3 ${report.menu.show ? "" : "opacity-50"}`}>
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={report.menu.remember}
                  disabled={disabled || !report.menu.show}
                  onChange={(e) => run("language-menu", { remember: e.target.checked })}
                />
                <span>
                  <span className="block text-sm font-medium">Remember the visitor&apos;s language</span>
                  <span className="block text-sm text-zinc-500">
                    After a visitor picks a language, every page they open shows in it until they close the tab, even a link to an {report.primary?.label ?? "original"} page.
                    Nothing is kept once the tab is closed.
                  </span>
                </span>
              </label>
            </div>
          ) : (
            <Notice tone="warning">Your site needs the latest site tools for these settings. Install the site update on Edit site, then come back here.</Notice>
          )}
        </Section>
      )}

      {data?.google && (
        <Section
          title="Google Translate"
          description="Google's free translator: visitors pick any language from a small box in the bottom-left corner, and Google translates the page in their browser."
        >
          {data.google.supported ? (
            <label className="flex cursor-pointer items-start gap-3" data-testid="google-translate">
              <input type="checkbox" className="mt-1" checked={data.google.on} disabled={disabled || googleSaving} onChange={(e) => setGoogle(e.target.checked)} />
              <span>
                <span className="block text-sm font-medium">Let visitors translate with Google Translate</span>
                <span className="block text-sm text-zinc-500">
                  Free and in over 100 languages, but the translations are Google&apos;s own: you can&apos;t edit them, and search engines don&apos;t see them. It works
                  alongside your own translations above. Publish to put it on your live site.
                </span>
              </span>
            </label>
          ) : (
            <Notice tone="warning">Your site needs the latest site update for this. Install it on Edit site, then come back here.</Notice>
          )}
        </Section>
      )}

      {report && report.languages.length > 0 && <LanguageTabs report={report} disabled={disabled} onRemove={remove} />}

      {report && report.orphans.length > 0 && (
        <Notice tone="warning">
          {report.orphans.length} translated page{report.orphans.length === 1 ? " has" : "s have"} no page to translate any more (it was removed or renamed), so{" "}
          {report.orphans.length === 1 ? "it isn't" : "they aren't"} shown: <Badge>{report.orphans.map((o) => o.file.split("/").pop()).join(", ")}</Badge>
        </Notice>
      )}
    </div>
  );
}

/** A page's address in `code`: / → /fr/, /about.html → /fr/about.html (the site's translatedUrl). */
const translatedUrl = (url: string, code: string) => (url === "/" ? `/${code}/` : `/${code}${url}`);

/** The site's other languages, one tab each: progress, the AI's translation, writing it by hand, a way to see the site in it, and its pages. */
function LanguageTabs({ report, disabled, onRemove }: { report: Report; disabled: boolean; onRemove: (language: LanguageReport) => void }) {
  const { run, claude, showOnSite } = useSite();
  const [chosen, setChosen] = useState<string | null>(null);
  // The page being translated by hand, if any.
  const [editing, setEditing] = useState<string | null>(null);
  // A removed or new language: the first tab.
  const language = report.languages.find((l) => l.code === chosen) ?? report.languages[0];

  const count = (s: PageStatus) => language.pages.filter((p) => p.status === s).length;
  const missing = count("missing");
  const outdated = count("outdated");
  const done = count("translated");
  const total = language.pages.length;
  const menuLeft = Math.max(0, (language.menu?.total ?? 0) - (language.menu?.translated ?? 0));
  const data = language.data ?? [];
  const dataLeft = data.filter((d) => d.status === "missing").length;
  const dataOutdated = data.filter((d) => d.status === "outdated").length;
  const editingPage = language.pages.find((p) => p.file === editing) ?? null;

  function choose(code: string) {
    setChosen(code);
    setEditing(null);
  }

  return (
    <section className="rounded-lg border border-zinc-200 dark:border-zinc-800">
      <div role="tablist" aria-label="Your site's other languages" className="flex flex-wrap gap-1 border-b border-zinc-200 px-3 pt-3 dark:border-zinc-800">
        {report.languages.map((l) => {
          const selected = l.code === language.code;
          const ready = l.pages.filter((p) => p.status === "translated").length;
          return (
            <button
              key={l.code}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => choose(l.code)}
              className={`-mb-px flex items-center gap-2 rounded-t-md border px-3 py-2 text-sm ${
                selected ? "border-zinc-200 border-b-white bg-white font-semibold dark:border-zinc-800 dark:border-b-zinc-950 dark:bg-zinc-950" : "border-transparent text-zinc-600 hover:text-zinc-950 dark:text-zinc-400"
              }`}
            >
              <span lang={l.code}>{l.label}</span>
              <span className="rounded-full bg-zinc-100 px-1.5 text-xs font-normal text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {ready}/{l.pages.length}
              </span>
              {l.hidden && <span className="rounded-full bg-amber-100 px-1.5 text-xs font-normal text-amber-800 dark:bg-amber-950 dark:text-amber-200">Hidden</span>}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-label={language.label} className="space-y-4 p-4" data-testid={`language-${language.code}`}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-64 flex-1">
            <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={`${language.label} translated`}>
              <div className="h-full bg-emerald-500" style={{ width: total ? `${(done / total) * 100}%` : "0%" }} />
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {done} of {total} pages translated{outdated ? `, ${outdated} changed since` : ""}
              {language.menu?.total ? ` · menu ${menuLeft ? `${language.menu.translated} of ${language.menu.total} words` : "translated"}` : ""}
              {data.length ? ` · shared wording ${data.length - dataLeft - dataOutdated} of ${data.length} files` : ""}
            </p>
          </div>
          <Button onClick={() => showOnSite(translatedUrl("/", language.code))}>See the site in {language.label}</Button>
          {(missing > 0 || menuLeft > 0 || dataLeft > 0) && (
            <Button variant="primary" disabled={disabled || !claude.ready} onClick={() => run("translate", { code: language.code })}>
              {missing > 0 ? `Translate ${missing} page${missing === 1 ? "" : "s"} with the AI` : "Translate the rest with the AI"}
            </Button>
          )}
          {(outdated > 0 || dataOutdated > 0) && (
            <Button disabled={disabled || !claude.ready} onClick={() => run("translate", { code: language.code, update: true })}>
              Update what changed
            </Button>
          )}
        </div>
        {!claude.ready && (missing > 0 || outdated > 0 || menuLeft > 0 || dataLeft > 0) && <p className="text-sm text-zinc-500">{claude.reason}</p>}
        {language.hidden ? (
          <Notice tone="warning">
            Visitors don&apos;t see {language.label}: it&apos;s only in your preview. Tick it under &ldquo;Shown to visitors&rdquo; when it&apos;s ready.
          </Notice>
        ) : (
          missing > 0 && (
            <Notice>
              {language.label} is in the language menu on every page. Pages not translated yet show their {report.primary?.label ?? "original"} words there, with the menus in{" "}
              {language.label}, until you translate them.
            </Notice>
          )
        )}

        {editingPage ? (
          <HandTranslation code={language.code} label={language.label} page={editingPage} onClose={() => setEditing(null)} />
        ) : (
          <ul className="max-h-96 divide-y divide-zinc-200 overflow-y-auto rounded-md border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {language.pages.map((page) => (
              <li key={page.file} className="flex flex-wrap items-center gap-2 px-3 py-2">
                <span className="text-sm font-medium">{page.title}</span>
                <span className="font-mono text-xs text-zinc-500">{page.url}</span>
                <span className={`ml-auto text-xs ${STATUS_TONE[page.status]}`}>{STATUS_WORDS[page.status]}</span>
                {page.status !== "translated" && (
                  <Button variant="ghost" className="text-xs" disabled={disabled || !claude.ready} onClick={() => run("translate", { code: language.code, page: page.file })}>
                    {page.status === "missing" ? "Translate with the AI" : "Update with the AI"}
                  </Button>
                )}
                <Button variant="ghost" className="text-xs" disabled={disabled} onClick={() => setEditing(page.file)}>
                  {page.status === "missing" ? "Write it yourself" : "Edit"}
                </Button>
                <Button variant="ghost" className="text-xs" onClick={() => showOnSite(translatedUrl(page.url, language.code))}>
                  See it
                </Button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-end">
          <Button variant="ghost" className="text-sm text-zinc-500" disabled={disabled} onClick={() => onRemove(language)}>
            Remove {language.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

type Translation = { file: string; translation: string; original: string; content: string | null; version: string };

/**
 * Translating a page by hand. "Texts" lists only the words people read (lib/translation-texts.ts),
 * each beside its original, with a filter: they're written back in place, so the page's design can't
 * break. "Whole file" is the page's file beside its translation, for anything else. The AI can
 * translate the page from here too. Saving records the page as it is, so it counts as translated
 * until the page changes.
 */
function HandTranslation({ code, label, page, onClose }: { code: string; label: string; page: LanguageReport["pages"][number]; onClose: () => void }) {
  const { owner, repo, busy, run, runAndWait, setStatus, claude } = useSite();
  // Bumped after the AI translated the page: the editor reloads it and stays open.
  const [reloads, setReloads] = useState(0);
  const [translating, setTranslating] = useState(false);
  const [loaded, setLoaded] = useState<Translation | null>(null);
  const [text, setText] = useState("");
  const [values, setValues] = useState<string[]>([]);
  const [mode, setMode] = useState<"texts" | "file">("texts");
  const [filter, setFilter] = useState("");
  const [onlyUntranslated, setOnlyUntranslated] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const query = `/languages/page?code=${encodeURIComponent(code)}&file=${encodeURIComponent(page.file)}`;
    api<Translation>(workspacePath(owner, repo, query))
      .then((t) => {
        if (cancelled) return;
        const start = t.content ?? t.original;
        setLoaded(t);
        setText(start);
        setValues(textsOf(start).map((x) => x.text));
      })
      .catch((err) => !cancelled && setError(err));
    return () => {
      cancelled = true;
    };
  }, [owner, repo, code, page.file, reloads]);

  // The texts view, when the translation still has the page's shape.
  const start = loaded ? (loaded.content ?? loaded.original) : "";
  const pairs = useMemo(() => (loaded ? pairTexts(loaded.original, start) : null), [loaded, start]);
  const showTexts = mode === "texts" && pairs !== null;

  // What a save writes: in the texts view, the file with the typed texts put back in place.
  const result = showTexts ? withTexts(start, textsOf(start), values) : text;
  const changed = loaded !== null && result !== start;

  async function save() {
    if (!loaded) return;
    setSaving(true);
    setError(null);
    try {
      const saved = await api<Translation & { status: Parameters<typeof setStatus>[0] }>(workspacePath(owner, repo, "/languages/page"), {
        method: "PUT",
        body: { code, file: page.file, content: result, version: loaded.version },
      });
      setStatus(saved.status);
      await run("languages-status");
      onClose();
    } catch (err) {
      setError(err);
    } finally {
      setSaving(false);
    }
  }

  async function translateWithAi() {
    if (changed && !(await confirmModal("Your changes here aren't saved. The AI's translation replaces them.", { title: "Translate with the AI?", confirmLabel: "Translate with the AI" }))) return;
    setTranslating(true);
    setError(null);
    try {
      const job = await runAndWait("translate", { code, page: page.file });
      if (job.status !== "succeeded") setError(new Error("The AI couldn't translate this page this time. Your earlier text is unchanged; try again or edit it here."));
      setReloads((n) => n + 1);
    } catch (err) {
      setError(err);
    } finally {
      setTranslating(false);
    }
  }

  // One text translated by the AI, put in its box (not saved until "Save translation").
  const [lineBusy, setLineBusy] = useState<Set<number>>(() => new Set());
  async function translateLine(i: number, original: string, kind: string) {
    setLineBusy((s) => new Set(s).add(i));
    setError(null);
    try {
      const { translation } = await api<{ translation: string }>(workspacePath(owner, repo, "/languages/text"), {
        method: "POST",
        body: { code, label, text: original, kind },
      });
      setValues((list) => Object.assign([...list], { [i]: translation }));
    } catch (err) {
      setError(err);
    } finally {
      setLineBusy((s) => {
        const next = new Set(s);
        next.delete(i);
        return next;
      });
    }
  }

  function switchTo(next: "texts" | "file") {
    // Carry the typing over: the texts view's result becomes the file, the file's texts the list.
    if (next === "file") setText(result);
    else setValues(textsOf(text).map((x) => x.text));
    setMode(next);
  }

  const needle = filter.trim().toLowerCase();
  const rows = (pairs ?? [])
    .map((pair, i) => ({ ...pair, i, value: values[i] ?? pair.translated }))
    .filter((row) => !needle || `${row.original}\n${row.value}\n${row.kind}`.toLowerCase().includes(needle))
    .filter((row) => !onlyUntranslated || row.value.trim() === row.original.trim());
  const untranslated = (pairs ?? []).filter((pair, i) => (values[i] ?? pair.translated).trim() === pair.original.trim()).length;

  return (
    <div className="space-y-3 rounded-md border border-zinc-200 p-3 dark:border-zinc-800" data-testid="hand-translation">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-semibold">
          {page.title} in <span lang={code}>{label}</span>
        </h3>
        <span className="font-mono text-xs text-zinc-500">{translatedUrl(page.url, code)}</span>
        <div role="tablist" aria-label="How to edit" className="ml-auto flex rounded-md border border-zinc-200 p-0.5 text-xs dark:border-zinc-800">
          {(["texts", "file"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={(m === "texts") === showTexts}
              disabled={m === "texts" && pairs === null}
              onClick={() => switchTo(m)}
              className={`rounded px-2 py-1 ${(m === "texts") === showTexts ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-950 disabled:opacity-40 dark:text-zinc-400"}`}
            >
              {m === "texts" ? "Texts" : "Whole file"}
            </button>
          ))}
        </div>
        <Button variant="primary" className="text-xs" disabled={!loaded || busy || saving || translating || !claude.ready} onClick={translateWithAi}>
          {translating ? "The AI is translating…" : "Translate this page with the AI"}
        </Button>
      </div>
      <ErrorText error={error} />

      {loaded && pairs === null && mode === "texts" && (
        <Notice tone="warning">This translation was changed by hand in a way that no longer matches the page text for text, so it can only be edited as a whole file.</Notice>
      )}

      {showTexts ? (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Find a text…"
              aria-label="Find a text"
              className={`${inputClass} max-w-xs`}
            />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={onlyUntranslated} onChange={(e) => setOnlyUntranslated(e.target.checked)} />
              Only ones not translated yet ({untranslated})
            </label>
            <span className="ml-auto text-xs text-zinc-500">
              {rows.length} of {pairs?.length ?? 0} texts
            </span>
          </div>
          <ol className="max-h-[28rem] divide-y divide-zinc-200 overflow-y-auto rounded-md border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {rows.map((row) => (
              <li key={row.i} className="grid gap-2 px-3 py-2 lg:grid-cols-2">
                <div className="space-y-1">
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{row.kind}</span>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300">{row.original}</p>
                </div>
                <div className="flex items-start gap-2">
                <textarea
                  value={row.value}
                  onChange={(e) => setValues((list) => Object.assign([...list], { [row.i]: e.target.value }))}
                  lang={code}
                  rows={Math.min(6, Math.max(1, Math.ceil(row.original.length / 70)))}
                  aria-label={`${row.kind}: ${row.original.slice(0, 60)}`}
                  className={`${inputClass} min-w-0 flex-1 text-sm ${row.value.trim() === row.original.trim() ? "bg-amber-50! dark:bg-amber-950/40!" : ""}`}
                  disabled={saving || lineBusy.has(row.i)}
                />
                <Button
                  variant="ghost"
                  className="shrink-0 text-xs"
                  disabled={saving || translating || lineBusy.has(row.i) || !claude.ready}
                  onClick={() => translateLine(row.i, row.original, row.kind)}
                  title={`Translate this text into ${label} with the AI`}
                >
                  {lineBusy.has(row.i) ? "Translating…" : "Translate"}
                </Button>
                </div>
              </li>
            ))}
            {rows.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">No text matches.</li>}
          </ol>
          <p className="text-xs text-zinc-500">
            Texts with an amber background still read as the original. Words that come from your Business info or shared texts (shown in {"{{ … }}"} on the page) are
            translated with &ldquo;Translate the rest with the AI&rdquo;.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm text-zinc-500">
            Change only the words people read. Keep the tags (&lt;…&gt;), the {"{{ … }}"} parts and the addresses as they are, so the page keeps its design.
          </p>
          <div className="grid gap-3 lg:grid-cols-2">
            <label className="space-y-1 text-xs font-medium text-zinc-500">
              <span>The page now</span>
              <textarea value={loaded?.original ?? ""} readOnly className={`${inputClass} h-80 font-mono text-xs`} />
            </label>
            <label className="space-y-1 text-xs font-medium text-zinc-500">
              <span lang={code}>{label}</span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                lang={code}
                spellCheck={false}
                className={`${inputClass} h-80 font-mono text-xs`}
                disabled={!loaded || saving}
                placeholder="Loading…"
              />
            </label>
          </div>
        </>
      )}

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button variant="primary" onClick={save} disabled={!loaded || saving || busy || (!changed && loaded.content !== null)}>
          {saving ? "Saving…" : "Save translation"}
        </Button>
      </div>
    </div>
  );
}
