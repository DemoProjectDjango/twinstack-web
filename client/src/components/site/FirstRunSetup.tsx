"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { api, isHomePage, workspacePath, type WorkspaceStatus } from "@/lib/site-api";
import { creditsFailedSnapshot, creditsSnapshot, subscribeCredits } from "@/lib/credits-store";
import { TEMPLATE_SITE_NAME as TEMPLATE_NAME } from "@/lib/repos";
import { clearPendingSetup, peekPendingSetup, readAsBase64, setupBody, type SetupAnswers } from "@/lib/setup";
import { clearSiteEntry, readSiteEntry } from "@/lib/site-entry";
import { markVisited } from "./HomePanel";
import { useSite } from "./site-context";
import { Button, ErrorText, inputClass } from "./ui";

// A new site's setup. Create a new site asks its questions before the site exists (setup/SetupFlow:
// what the business does, a brief, the AI's analysis and the questions it chose, then a review), and
// lib/setup.ts hands the answers over. Here they're applied as soon as the site is ready (AutoSetup):
// the logo and photos are uploaded, the server saves the rest (POST …/setup: Business info, the
// header's name and logo, the notes' site profile), makes the pages to write and saves the build's
// plan; then the server builds the site as one job (site-build, server/src/setup-build.js): the
// homepage, a matching header and footer, and the pages the owner chose to have made now.
// A site entered from the dashboard without those answers (one made before, or a repo brought in) is
// only asked what the business does (DescribeSite), until it says (site.config.json `description`,
// which Business info also sets). Never on a reload (lib/site-entry.ts), and SiteManager mounts it,
// so moving between screens doesn't bring it back. Skipping hides it for this visit.

export function FirstRunSetup() {
  const { owner, repo, overview } = useSite();
  // Only when entered from the dashboard; skipped or finished hides it for the rest of the visit.
  // (The overview loads in the browser, so this renders nothing during hydration either way.)
  const [hidden, setHidden] = useState(() => typeof window === "undefined" || !readSiteEntry(owner, repo));
  // The answers Create a new site collected, if this is the site it just made.
  const [pending] = useState(() => (typeof window === "undefined" ? null : peekPendingSetup(owner, repo)));
  useEffect(() => {
    clearSiteEntry(owner, repo);
    clearPendingSetup(owner, repo);
  }, [owner, repo]);

  if (hidden || !overview) return null;
  if (pending) return <AutoSetup setup={pending} onDone={() => setHidden(true)} />;
  // A site that's already made is only asked what the business does (its name is set when it's
  // created, and Business info changes it). Servers from before `description` was sent: never asked.
  if (overview.site.description === undefined || overview.site.description.trim()) return null;

  return <DescribeSite onDone={() => setHidden(true)} />;
}

/** Saves the setup's answers into the site, then starts its build. Throws when a save fails. */
function useApplySetup() {
  const { owner, repo, overview, claude, refresh, setStatus, run } = useSite();

  return async function apply(setup: SetupAnswers) {
    // 1. The files, where the editor's uploads go.
    let logo: string | undefined;
    if (setup.logo) {
      const saved = await api<{ path: string }>(workspacePath(owner, repo, "/brand/image"), { method: "POST", body: { name: setup.logo.name, data: await readAsBase64(setup.logo) } });
      logo = saved.path;
    }
    let favicon: string | undefined;
    if (setup.favicon) {
      const saved = await api<{ path: string }>(workspacePath(owner, repo, "/brand/image"), { method: "POST", body: { name: setup.favicon.name, data: await readAsBase64(setup.favicon) } });
      favicon = saved.path;
    }
    const photos: string[] = [];
    for (const photo of setup.photos) {
      const saved = await api<{ path: string }>(workspacePath(owner, repo, "/uploads"), { method: "POST", body: { name: photo.name, data: await readAsBase64(photo) } });
      photos.push(saved.path);
    }
    // 2. The answers, saved by the server, which makes the pages and plans the build.
    const hasHome = overview?.collections.some((c) => c.pages.some(isHomePage)) ?? false;
    const saved = await api<{ request: string; build?: boolean; status: WorkspaceStatus }>(workspacePath(owner, repo, "/setup"), {
      method: "POST",
      body: {
        setup: setupBody(setup, { logo, favicon, photos }),
        // A new site has only its starter homepage: Claude needn't look around first.
        options: { hasHome, chrome: Boolean(overview?.features.chromeDesign), fresh: (overview?.collections.flatMap((c) => c.pages).length ?? 0) <= 1 },
      },
    });
    setStatus(saved.status);
    // These answers are the site details the first publish would ask to check.
    markVisited(owner, repo, "details");
    await refresh();
    // 3. The server builds the site from them, as one job the status strip follows.
    if (claude.ready && saved.build) await run("site-build");
  };
}

/** The window shown while the setup is saved: a spinner, or what went wrong. */
function SetupWindow({ children, onCancel }: { children: React.ReactNode; onCancel: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="first-run-heading"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-zinc-200 bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm dark:border-zinc-800"
    >
      {children}
    </dialog>
  );
}

/**
 * Applies the answers Create a new site collected, once the site can take them: its overview loaded,
 * nothing else running on it, and the account's Claude credits known (so the build isn't skipped
 * for credits still loading).
 */
function AutoSetup({ setup, onDone }: { setup: SetupAnswers; onDone: () => void }) {
  const { busy } = useSite();
  const apply = useApplySetup();
  const credits = useSyncExternalStore(subscribeCredits, creditsSnapshot, () => null);
  const creditsFailed = useSyncExternalStore(subscribeCredits, creditsFailedSnapshot, () => false);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState<unknown>(null);
  const started = useRef(-1);
  const ready = !busy && (credits !== null || creditsFailed);

  useEffect(() => {
    if (!ready || started.current === attempt) return;
    started.current = attempt;
    apply(setup).then(onDone, setError);
    // `apply` is new each render; the attempt and readiness decide when to run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, attempt]);

  return (
    <SetupWindow onCancel={() => error && onDone()}>
      {error ? (
        <div className="p-6 sm:p-8">
          <h2 id="first-run-heading" className="text-lg font-semibold">
            Your answers couldn&apos;t all be saved
          </h2>
          <div className="mt-3">
            <ErrorText error={error} />
          </div>
          <div className="mt-6 flex items-center gap-2">
            <Button variant="ghost" onClick={onDone} className="px-4 py-2 text-zinc-500">
              Skip for now
            </Button>
            <Button
              variant="primary"
              className="ml-auto px-5 py-2"
              onClick={() => {
                setError(null);
                setAttempt(attempt + 1);
              }}
            >
              Try again
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center px-8 py-14 text-center" aria-live="polite">
          <span aria-hidden="true" className="size-10 animate-spin rounded-full border-[3px] border-zinc-200 border-t-foreground dark:border-zinc-800" />
          <h2 id="first-run-heading" className="mt-5 text-lg font-semibold">
            Setting up {setup.name || "your site"}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{setup.photos.length || setup.logo ? "Saving your answers and pictures…" : "Saving your answers…"}</p>
        </div>
      )}
    </SetupWindow>
  );
}

/**
 * For a site that exists but doesn't say what the business does: that one question, saved as
 * site.config.json `description` (Business info's About, the same route). The rest of the setup
 * (templates, the brief, the AI's questions and plan) belongs to Create a new site.
 */
function DescribeSite({ onDone }: { onDone: () => void }) {
  const { owner, repo, overview, refresh } = useSite();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const description = text.trim();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!description || saving) return;
    setSaving(true);
    setError(null);
    try {
      await api(workspacePath(owner, repo, "/static-info/site"), { method: "PUT", body: { data: { description } } });
      await refresh();
      onDone();
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  }

  const siteName = overview?.site.name?.trim();
  const name = siteName && siteName !== TEMPLATE_NAME ? siteName : overview?.displayName?.trim();
  return (
    <SetupWindow onCancel={onDone}>
      <form onSubmit={save} className="p-6 sm:p-8">
        <h2 id="first-run-heading" className="text-2xl font-semibold tracking-tight">
          What does {name || "your business"} do?
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          One or two sentences, the way you&apos;d tell a customer. It goes under your name on the homepage and in search results.
        </p>
        <textarea
          autoFocus
          rows={3}
          maxLength={300}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="A family bakery making sourdough, pastries and celebration cakes every morning."
          aria-labelledby="first-run-heading"
          className={`${inputClass} mt-5 w-full resize-none`}
        />
        {error ? (
          <div className="mt-3">
            <ErrorText error={error} />
          </div>
        ) : null}
        <div className="mt-6 flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={onDone} className="px-4 py-2 text-zinc-500">
            Skip
          </Button>
          <Button type="submit" variant="primary" disabled={!description || saving} className="ml-auto px-5 py-2">
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      </form>
    </SetupWindow>
  );
}
