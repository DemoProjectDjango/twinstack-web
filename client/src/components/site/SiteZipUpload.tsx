"use client";

import { useEffect, useRef, useState } from "react";
import { api, workspacePath, type WorkspaceStatus } from "@/lib/site-api";
import { toast } from "@/lib/toast";
import { BRING_IN_ALL_EVENT, type BringInRequest } from "./OriginalPages";
import { useSite } from "./site-context";
import { Button, ErrorText } from "./ui";
import { ZipReview, type ZipChoice, type ZipReviewData } from "./ZipReview";

// Upload a website (.zip) (server/src/site-zip.js): a whole website's files, from a zip of its
// folder. It goes up in pieces (the server in front takes 16 MB a request), is unpacked on the
// server with strict limits beside the site (not into it), and the owner then chooses what to add
// (ZipReview): new pages and files start ticked, anything that would replace what the site has
// starts unticked. The chosen pages are then brought in looking as they did, by "Pages from your
// old site" (OriginalPages), which this starts.

const MAX_MB = 200;
const PIECE_BYTES = 6 * 1024 * 1024;

type Applied = { pages: string[]; files: number; replaced: number; left: number; status: WorkspaceStatus };

/** A slice of the file as base64 (without the data: prefix). */
function piece(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ""));
    reader.onerror = () => reject(reader.error ?? new Error("The file couldn't be read."));
    reader.readAsDataURL(blob);
  });
}

export function SiteZipUpload() {
  const { owner, repo, busy, setStatus, refresh, claude } = useSite();
  const [progress, setProgress] = useState<number | null>(null);
  const [stage, setStage] = useState<"uploading" | "unpacking" | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [review, setReview] = useState<ZipReviewData | null>(null);
  // Errors from adding or cancelling: shown in the window while it's open, under the notice otherwise.
  const [reviewError, setReviewError] = useState<unknown>(null);
  const waiting = useRef<HTMLDivElement>(null);
  const [applying, setApplying] = useState(false);
  // The review window is open (it opens after an upload; a waiting upload found on load waits for a press).
  const [open, setOpen] = useState(false);

  // An upload still waiting for a choice (from before a reload) comes back.
  useEffect(() => {
    let cancelled = false;
    api<{ review: ZipReviewData | null }>(workspacePath(owner, repo, "/site-zip/review"))
      .then((data) => !cancelled && setReview(data.review))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [owner, repo]);

  async function upload(file: File) {
    setError(null);
    if (!/\.zip$/i.test(file.name)) {
      setError(new Error("Choose a .zip file: the website's folder, compressed."));
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(new Error(`${file.name} is over ${MAX_MB} MB. Leave out videos and very large files, then compress the folder again.`));
      return;
    }
    setReview(null);
    try {
      setStage("uploading");
      setProgress(0);
      const { id } = await api<{ id: string }>(workspacePath(owner, repo, "/site-zip/start"), { method: "POST", body: {} });
      const pieces = Math.max(1, Math.ceil(file.size / PIECE_BYTES));
      for (let index = 0; index < pieces; index++) {
        const data = await piece(file.slice(index * PIECE_BYTES, (index + 1) * PIECE_BYTES));
        await api(workspacePath(owner, repo, "/site-zip/chunk"), { method: "POST", body: { id, index, data } });
        setProgress(Math.round(((index + 1) / pieces) * 100));
      }
      setStage("unpacking");
      setReview(await api<ZipReviewData>(workspacePath(owner, repo, "/site-zip/finish"), { method: "POST", body: { id, name: file.name } }));
      setOpen(true);
    } catch (err) {
      setError(err);
    } finally {
      setStage(null);
      setProgress(null);
    }
  }

  async function apply({ paths, useChrome }: ZipChoice) {
    setReviewError(null);
    setApplying(true);
    try {
      const applied = await api<Applied>(workspacePath(owner, repo, "/site-zip/apply"), { method: "POST", body: { paths } });
      setStatus(applied.status);
      setReview(null);
      setOpen(false);
      await refresh();
      const kept = applied.left ? ` Kept ${applied.left} of your own.` : "";
      const pages = applied.pages.length;
      const others = applied.files - pages;
      const added = [pages && `${pages} ${pages === 1 ? "page" : "pages"}`, others && `${others} ${others === 1 ? "file" : "files"}`].filter(Boolean).join(" and ");
      toast.success(`Added ${added || "nothing new"}.${kept}${pages ? ` Bringing ${pages === 1 ? "the page" : "the pages"} in now.` : ""}`);
      // The list below brings the chosen pages in, looking as they did.
      if (pages) window.dispatchEvent(new CustomEvent<BringInRequest>(BRING_IN_ALL_EVENT, { detail: { files: applied.pages, useChrome } }));
    } catch (err) {
      setReviewError(err);
    } finally {
      setApplying(false);
    }
  }

  async function cancel() {
    setReviewError(null);
    try {
      await api(workspacePath(owner, repo, "/site-zip/review"), { method: "DELETE" });
      setReview(null);
      setOpen(false);
    } catch (err) {
      setReviewError(err);
    }
  }

  function closeReview() {
    setOpen(false);
    setReviewError(null);
    // On a phone the "not on your website yet" card sits at the bottom: keep the notice above it.
    requestAnimationFrame(() => waiting.current?.scrollIntoView({ block: "center", behavior: "smooth" }));
  }

  const working = stage !== null || applying;
  return (
    <section aria-label="Upload a website" className="rounded-lg border border-dashed border-zinc-300 p-4 dark:border-zinc-700">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1 basis-56">
          <h3 className="font-medium">Upload a website (.zip)</h3>
          <p className="mt-0.5 text-sm text-zinc-500">
            Have your website&apos;s files? Compress its folder into a .zip (up to {MAX_MB} MB) and upload it: every page comes in
            looking as it did, with its pictures, fonts and styles. Building the pages uses some AI credits each.
          </p>
        </div>
        <label
          className={`inline-flex rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background ${working || busy || !claude.ready ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:opacity-90"}`}
        >
          {stage === "uploading" ? `Uploading… ${progress ?? 0}%` : stage === "unpacking" ? "Unpacking…" : "Choose a .zip"}
          <input
            type="file"
            accept=".zip,application/zip,application/x-zip-compressed"
            className="sr-only"
            disabled={working || busy || !claude.ready}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void upload(file);
            }}
          />
        </label>
      </div>
      {progress !== null && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Upload">
          <div className="h-full bg-foreground transition-[width]" style={{ width: `${progress}%` }} />
        </div>
      )}
      {!claude.ready && <p className="mt-2 text-xs text-zinc-500">{claude.reason}</p>}
      {error ? <ErrorText error={error} /> : null}
      {review && !open && (
        <div ref={waiting} className="mt-3 flex flex-wrap items-center gap-2 rounded-md bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-900">
          <span className="min-w-0 flex-1 basis-56">
            <span className="font-medium">{review.name}</span> is uploaded and waiting: nothing is added until you choose.
          </span>
          {reviewError ? <div className="basis-full"><ErrorText error={reviewError} /></div> : null}
          <Button variant="primary" disabled={busy} onClick={() => setOpen(true)}>
            Choose what to add
          </Button>
          <Button variant="ghost" disabled={busy} onClick={() => void cancel()}>
            Cancel upload
          </Button>
        </div>
      )}
      {review && open && (
        <ZipReview
          key={`${review.name}:${review.items.length}`}
          review={review}
          working={applying || busy}
          onApply={(choice) => void apply(choice)}
          onCancel={() => void cancel()}
          onClose={closeReview}
          error={reviewError}
        />
      )}

    </section>
  );
}
