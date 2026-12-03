"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { confirmModal } from "@/lib/confirm";
import { Badge, Button, ErrorText, Notice } from "./ui";

// What an uploaded website's zip holds, compared with the site (server/src/site-zip.js importZip):
// nothing is added until the owner chooses here. New pages and files start ticked; anything that
// would replace what the site already has starts unticked, with a way to look at both versions.
// It's a modal window: closing it (Escape, ×, "Decide later") keeps the upload waiting, and the
// uploader offers it again; "Cancel upload" throws it away.

export type ZipItem = {
  path: string;
  kind: "page" | "file";
  target: string;
  address?: string;
  title?: string | null;
  size: number;
  status: "new" | "same" | "changed" | "replaces-page";
  existing?: { title: string; file: string };
};

export type ZipReviewData = {
  name: string;
  items: ZipItem[];
  skipped: { name: string; reason: string }[];
  // Where the site's header and footer come from now.
  chrome: "standard" | "designed" | "copied";
  // Signed preview addresses: the uploaded files, and the site as last built.
  previewUrl: string;
  sitePreviewUrl: string;
};

export type ZipChoice = { paths: string[]; useChrome: boolean };

const conflict = (item: ZipItem) => item.status === "changed" || item.status === "replaces-page";
const encodePath = (p: string) => p.split("/").map(encodeURIComponent).join("/");

function size(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function StatusBadge({ item }: { item: ZipItem }) {
  if (item.status === "new") return <Badge>New</Badge>;
  if (item.status === "same") return <Badge>Already in your site</Badge>;
  const label = item.status === "replaces-page" ? `Replaces your page “${item.existing?.title ?? item.address}”` : "Different from your copy";
  return (
    <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300">
      {label}
    </span>
  );
}

export function ZipReview({
  review,
  working,
  onApply,
  onCancel,
  onClose,
  error,
}: {
  review: ZipReviewData;
  working: boolean;
  onApply: (choice: ZipChoice) => void;
  onCancel: () => void;
  // Hides the window, keeping the upload waiting.
  onClose: () => void;
  // What went wrong adding or cancelling: the window covers the page, so it shows here.
  error?: unknown;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  const choosable = useMemo(() => review.items.filter((i) => i.status !== "same"), [review]);
  const [chosen, setChosen] = useState<Set<string>>(() => new Set(choosable.filter((i) => i.status === "new").map((i) => i.path)));
  // The uploaded website's header and footer become the site's only when the site still has the
  // template's own: a designed or copied pair is kept unless the owner says otherwise.
  const [useChrome, setUseChrome] = useState(review.chrome === "standard");

  const pages = review.items.filter((i) => i.kind === "page");
  const files = review.items.filter((i) => i.kind === "file");
  const conflicts = choosable.filter(conflict);
  const same = review.items.filter((i) => i.status === "same");
  const chosenPages = pages.filter((p) => chosen.has(p.path));
  const replacing = conflicts.filter((i) => chosen.has(i.path));

  const toggle = (path: string, on: boolean) =>
    setChosen((now) => {
      const next = new Set(now);
      if (on) next.add(path);
      else next.delete(path);
      return next;
    });
  // Exactly the new ones of `items` ticked: anything that would replace the site's own is unticked.
  const onlyNew = (items: ZipItem[]) =>
    setChosen((now) => {
      const next = new Set(now);
      for (const i of items) {
        if (i.status === "new") next.add(i.path);
        else next.delete(i.path);
      }
      return next;
    });
  // Ticking everything also ticks what would replace the site's own: that's asked first.
  async function tickAll(items: ZipItem[]) {
    const clashes = items.filter((i) => conflict(i) && !chosen.has(i.path));
    if (clashes.length) {
      const ok = await confirmModal(
        `${clashes.length} of them ${clashes.length === 1 ? "has" : "have"} the same name or address as something your site already has, and adding ${clashes.length === 1 ? "it replaces yours" : "them replaces yours"}. Tick ${clashes.length === 1 ? "it" : "them"} too?`,
        { title: "Replace your own too?", confirmLabel: "Tick all, replacing mine", danger: true },
      );
      if (!ok) return onlyNew(items);
    }
    setAll(items, true);
  }
  const setAll = (items: ZipItem[], on: boolean) =>
    setChosen((now) => {
      const next = new Set(now);
      for (const i of items) {
        if (i.status === "same") continue;
        if (on) next.add(i.path);
        else next.delete(i.path);
      }
      return next;
    });

  const viewUpload = (item: ZipItem) => `${review.previewUrl}${encodePath(item.path)}`;
  // The site's own version, as last built: the page at its address, or the file at its published place.
  const viewSite = (item: ZipItem) =>
    `${review.sitePreviewUrl}${item.kind === "page" ? encodePath((item.address ?? "/").replace(/^\//, "")) : encodePath(item.target.replace(/^static\//, ""))}`;

  function row(item: ZipItem) {
    const disabled = item.status === "same" || working;
    return (
      <li key={item.path} data-path={item.path} data-status={item.status} className="flex flex-wrap items-center gap-2 px-3 py-2">
        <label className={`flex min-w-0 flex-1 basis-64 items-start gap-2 ${disabled ? "" : "cursor-pointer"}`}>
          <input
            type="checkbox"
            className="mt-1"
            disabled={disabled}
            checked={item.status === "same" ? false : chosen.has(item.path)}
            onChange={(e) => toggle(item.path, e.target.checked)}
            aria-label={`Add ${item.path}`}
          />
          <span className="min-w-0">
            {item.kind === "page" ? (
              <>
                <span className="font-medium">{item.title || item.path}</span> <span className="text-zinc-500">{item.address}</span>
              </>
            ) : (
              <span className="break-all">{item.path}</span>
            )}
            <span className="ml-2 text-xs text-zinc-400">{size(item.size)}</span>
          </span>
        </label>
        <StatusBadge item={item} />
        <a href={viewUpload(item)} target="_blank" rel="noreferrer" className="text-xs font-medium underline">
          View uploaded<span className="sr-only"> (opens a new tab)</span> ↗
        </a>
        {conflict(item) && (
          <a href={viewSite(item)} target="_blank" rel="noreferrer" className="text-xs font-medium underline">
            View yours<span className="sr-only"> (opens a new tab)</span> ↗
          </a>
        )}
      </li>
    );
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="zip-review-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!working) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] open:flex w-[calc(100%-1rem)] max-w-3xl sm:w-[calc(100%-2rem)] flex-col rounded-lg border border-zinc-200 bg-background p-0 text-foreground shadow-xl backdrop:bg-black/50 dark:border-zinc-800"
    >
      <div className="flex items-start gap-3 border-b border-zinc-200 px-4 py-3 sm:px-5 sm:py-4 dark:border-zinc-800">
        <div className="min-w-0 flex-1">
          <h2 id="zip-review-title" className="text-base font-semibold sm:text-lg">
            Choose what to add from{" "}
            <span className="block truncate" title={review.name}>
              {review.name}
            </span>
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
          {pages.length} {pages.length === 1 ? "page" : "pages"} and {files.length} other {files.length === 1 ? "file" : "files"}. Nothing is added
          until you choose.
            {same.length > 0 && ` ${same.length} ${same.length === 1 ? "is" : "are"} already in your site exactly.`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          disabled={working}
          aria-label="Close (the upload keeps waiting)"
          title="Close: the upload keeps waiting"
          className="rounded-md px-2 py-1 text-xl leading-none text-zinc-500 hover:bg-zinc-100 hover:text-foreground disabled:opacity-50 dark:hover:bg-zinc-800"
        >
          ×
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 sm:px-5 sm:py-4">

      {conflicts.length > 0 && (
        <Notice tone="warning">
          {/* On a phone one line, with the rest behind "Why?", so the lists keep the room. */}
          <span className="sm:hidden">
            {conflicts.length} {conflicts.length === 1 ? "clashes" : "clash"} with your site, unticked.{" "}
            <details className="inline [&[open]>summary]:hidden">
              <summary className="inline cursor-pointer underline">Why?</summary>
              <span>
                {" "}
                {conflicts.length === 1 ? "It has" : "They have"} the same name or address as something your site already has, so your site keeps its own.
                Look at both versions and tick the ones you want to replace yours.
              </span>
            </details>
          </span>
          <span className="hidden sm:inline">
            {conflicts.length} {conflicts.length === 1 ? "file has" : "files have"} the same name or address as something your site already has. They
            start unticked, so your site keeps its own. Look at both versions and tick the ones you want to replace yours.
          </span>
        </Notice>
      )}

      <div className="space-y-1">
        <div className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 text-sm whitespace-nowrap sm:gap-2">
          <span className="mr-1 font-medium">Pages</span>
          <Button variant="ghost" disabled={working} onClick={() => void tickAll(pages)}>
            Tick all
          </Button>
          <Button variant="ghost" disabled={working} onClick={() => onlyNew(pages)}>
            Only new ones
          </Button>
          <Button variant="ghost" disabled={working} onClick={() => setAll(pages, false)}>
            Untick all
          </Button>
        </div>
        <ul aria-label="Pages in the zip" className="max-h-64 divide-y divide-zinc-200 overflow-y-auto rounded-md border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
          {pages.map(row)}
        </ul>
      </div>

      {files.length > 0 && (
        <details className="space-y-1" open={files.some(conflict)}>
          <summary className="cursor-pointer text-sm">
            <span className="font-medium">Other files</span>{" "}
            <span className="text-zinc-500">
              ({files.filter((f) => chosen.has(f.path)).length} of {files.filter((f) => f.status !== "same").length} ticked: pictures, styles, fonts…)
            </span>
          </summary>
          <div className="-mx-1 mt-1 flex items-center gap-1 overflow-x-auto px-1 text-sm whitespace-nowrap sm:gap-2">
            <Button variant="ghost" disabled={working} onClick={() => void tickAll(files)}>
              Tick all
            </Button>
            <Button variant="ghost" disabled={working} onClick={() => onlyNew(files)}>
              Only new ones
            </Button>
            <Button variant="ghost" disabled={working} onClick={() => setAll(files, false)}>
              Untick all
            </Button>
          </div>
          <ul aria-label="Other files in the zip" className="max-h-64 divide-y divide-zinc-200 overflow-y-auto rounded-md border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
            {files.map(row)}
          </ul>
        </details>
      )}

      {chosenPages.length > 0 && (
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" checked={useChrome} disabled={working} onChange={(e) => setUseChrome(e.target.checked)} />
          <span>
            Use the uploaded website&apos;s header and footer for your whole site
            <span className="block text-xs text-zinc-500">
              {review.chrome === "standard"
                ? "Untick to keep your site's current header and footer."
                : "Your site has its own header and footer now. Tick this only to replace them."}
            </span>
          </span>
        </label>
      )}

      {review.skipped.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-zinc-600 dark:text-zinc-400">
            {review.skipped.length} {review.skipped.length === 1 ? "file was" : "files were"} left out
          </summary>
          <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto text-xs text-zinc-500">
            {review.skipped.map((s) => (
              <li key={s.name} className="break-all">
                {s.name}: {s.reason}
              </li>
            ))}
          </ul>
        </details>
      )}

      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-zinc-200 px-4 py-2 sm:px-5 sm:py-3 dark:border-zinc-800">
        {error ? (
          <div className="basis-full">
            <ErrorText error={error} />
          </div>
        ) : null}
        <Button variant="primary" disabled={working || chosen.size === 0} onClick={() => onApply({ paths: [...chosen], useChrome })}>
          {working ? "Adding…" : `Add ${chosen.size} selected`}
        </Button>
        <Button variant="ghost" disabled={working} onClick={onCancel}>
          Cancel upload
        </Button>
        <span className="hidden sm:contents">
          <Button variant="ghost" disabled={working} onClick={onClose}>
            Decide later
          </Button>
        </span>
        {(replacing.length > 0 || chosenPages.length > 0) && (
          <p className="basis-full text-xs text-zinc-500">
            {replacing.length > 0 && (
              <span className="text-amber-700 dark:text-amber-400">
                {replacing.length} {replacing.length === 1 ? "file" : "files"} on your site will be replaced.{" "}
              </span>
            )}
            {chosenPages.length > 0 && <>Bringing {chosenPages.length === 1 ? "the page" : `${chosenPages.length} pages`} in uses AI credits.</>}
          </p>
        )}
      </div>
    </dialog>
  );
}
