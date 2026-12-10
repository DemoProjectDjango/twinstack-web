import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import {
  CSS_SOURCE_PATH,
  HTML_SOURCE_PATH,
  IMAGE_PATH,
  JS_SOURCE_PATH,
  PROPOSAL_FILE,
  PROPOSAL_PREVIEW_INPUT,
  PROPOSAL_SITE_DIR,
  FOOTER_PARTIAL,
  HEADER_PARTIAL,
  clearProposal,
  prepareProposalPreview,
  htmlSourceExists,
  isEditableMarkdown,
} from "./site-files.js";
import { WorkspaceError, clearPreviewStamp, markInstalled, markPreviewBuilt, workspaceDir } from "./workspace.js";
import { adoptHeaderLogo } from "./brand.js";
import { adoptCopiedMenu } from "./navigation.js";
import { SEO_REPORT } from "./seo.js";
import { MAX_REFERENCES, copyReference, referencePath } from "./assistant/attachments.js";
import { saveCheckReport } from "./site-check.js";
import { buildSteps } from "./setup-build.js";
import { scanMissingPages } from "./missing-pages.js";
import { LANGUAGES_REPORT, languageCode, languageLabel } from "./languages.js";

// Every command the site manager can run, mapped to the same scripts the
// site's package.json runs. User input only ever becomes separate argv
// entries for a fixed script (no shell), and values that could be read as a
// flag are rejected.
//
// `claude: true` marks the commands that call Claude: the route hands each of
// them the site's latest work log first (prepareWorkLog in site-files.js) and
// saves what it logged afterwards.
//
// `sized` gives the instruction a command's task size is measured from (task-size.js): the route
// passes the size to the script as TWINSTACK_TASK_SIZE, so only small work goes to the cheaper model.

const NODE = process.execPath;
const MINUTE = 60 * 1000;
const NEW_TYPES = ["page", "product", "service", "post", "case"];

export function npmCli() {
  const dir = path.dirname(NODE);
  const candidates = [
    process.env.npm_execpath,
    path.join(dir, "node_modules", "npm", "bin", "npm-cli.js"),
    path.join(dir, "..", "lib", "node_modules", "npm", "bin", "npm-cli.js"),
  ];
  const found = candidates.find((c) => c?.endsWith("npm-cli.js") && existsSync(c));
  if (!found) throw new WorkspaceError("npm isn't available on the server.", 500);
  return found;
}

function script(name, args = [], timeoutMs = 10 * MINUTE) {
  const file = `scripts/${name}`;
  return { file: NODE, args: [file, ...args], display: ["node", file, ...args.map(quote)].join(" "), timeoutMs };
}

// The preview is built beside dist/ and swapped in once it's done. build.js empties its folder
// first, so building into dist/ itself left a big site (an imported one, say) missing pages and
// styles for as long as the build ran: "Open full size" then showed an error or a bare page, and
// a failed build left no preview at all. Copies whose build.js predates --out build in place.
const PREVIEW_NEXT = ".git/twinstack-preview-next";
const PREVIEW_OLD = ".git/twinstack-preview-old";

/** Renames, tried again for a moment while Windows still has a file in it open (being served). */
async function renameRetrying(from, to) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fs.rename(from, to);
    } catch (err) {
      if (attempt >= 10 || !["EPERM", "EBUSY", "EACCES"].includes(err.code)) throw err;
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
}

function languagesStatus() {
  return script("translate.js", ["--status", `--json=${LANGUAGES_REPORT}`]);
}

function previewBuild() {
  const inPlace = script("build.js", ["--drafts"]);
  return {
    display: "Building the preview",
    run: async ({ exec, cwd }) => {
      const source = await fs.readFile(path.join(cwd, "scripts", "build.js"), "utf8").catch(() => "");
      if (!source.includes("option('out')")) {
        if ((await exec(inPlace)).code !== 0) throw new Error("The build failed.");
        return;
      }
      const next = path.join(cwd, PREVIEW_NEXT);
      const old = path.join(cwd, PREVIEW_OLD);
      const dist = path.join(cwd, "dist");
      await fs.rm(next, { recursive: true, force: true });
      if ((await exec(script("build.js", ["--drafts", `--out=${PREVIEW_NEXT}`]))).code !== 0) {
        await fs.rm(next, { recursive: true, force: true });
        throw new Error("The build failed, so the preview still shows the site as it was.");
      }
      await fs.rm(old, { recursive: true, force: true });
      if (existsSync(dist)) await renameRetrying(dist, old);
      await renameRetrying(next, dist);
      await fs.rm(old, { recursive: true, force: true }).catch(() => {});
    },
  };
}

function quote(arg) {
  return /^[\w./:=@-]+$/.test(arg) ? arg : JSON.stringify(arg);
}

function text(input, name, label, { max = 200, multiline = false, optional = false } = {}) {
  const raw = input?.[name];
  if (raw === undefined || raw === null || raw === "") {
    if (optional) return null;
    throw new WorkspaceError(`${label} is required.`, 400);
  }
  if (typeof raw !== "string") throw new WorkspaceError(`${label} must be text.`, 400);
  const value = raw.trim();
  if (!value && !optional) throw new WorkspaceError(`${label} is required.`, 400);
  if (value.length > max) throw new WorkspaceError(`${label} must be at most ${max} characters.`, 400);
  if (value.startsWith("-")) throw new WorkspaceError(`${label} can't start with "-".`, 400);
  if (value.includes("\0") || (!multiline && /[\r\n]/.test(value))) {
    throw new WorkspaceError(`${label} must be a single line.`, 400);
  }
  return value || null;
}

const flag = (input, name) => input?.[name] === true;

/** What a command's task size is measured from: its instruction, images and the assistant's label. */
function sizeOf(input) {
  const hint = ["small", "complex"].includes(input?.taskSize) ? input.taskSize : null;
  return { instruction: typeof input?.instruction === "string" ? input.instruction : "", images: Array.isArray(input?.images) ? input.images : [], hint };
}

const MARKDOWN_PAGE = /^content\/[\w./-]+\.md$/;
const MAX_IMAGES = 6;

function markdownPage(input) {
  const page = text(input, "page", "Page", { max: 300 });
  if (!MARKDOWN_PAGE.test(page) || page.split("/").includes("..")) {
    throw new WorkspaceError("Pick a page: a .md file under content/.", 400);
  }
  return page;
}

/** --image flags, and for a preview the flags that save it where the web UI reads it back. */
function claudeFlags(input) {
  const args = images(input).map((image) => `--image=${image}`);
  // Inside .git, so the preview is never a change.
  if (flag(input, "dryRun")) args.push("--dry-run", `--proposal-out=${PROPOSAL_FILE}`);
  return args;
}

/** Uploaded stylesheets (saveHtmlSource) for a --keep-styles conversion. */
function cssSources(input) {
  const list = input?.css ?? [];
  if (!Array.isArray(list) || list.length > 10) throw new WorkspaceError("Add at most 10 CSS files.", 400);
  return list.map((entry) => {
    if (typeof entry !== "string" || !CSS_SOURCE_PATH.test(entry) || entry.split("/").includes("..")) {
      throw new WorkspaceError("Upload the CSS files again.", 400);
    }
    return entry;
  });
}

/** Uploaded scripts (saveHtmlSource) the page loads from its own files, kept with it (--js). */
function jsSources(input) {
  const list = input?.js ?? [];
  if (!Array.isArray(list) || list.length > 10) throw new WorkspaceError("Add at most 10 JavaScript files.", 400);
  return list.map((entry) => {
    if (typeof entry !== "string" || !JS_SOURCE_PATH.test(entry) || entry.split("/").includes("..")) {
      throw new WorkspaceError("Upload the JavaScript files again.", 400);
    }
    return entry;
  });
}

/** Images for a Claude edit: https URLs, or image files under assets/img/ in the repo. */
/** Attached screenshots (att_… ids, at most MAX_REFERENCES) of a design the page should copy (edit-page.js --reference). */
function references(input) {
  const list = input?.references ?? [];
  if (!Array.isArray(list) || list.length > MAX_REFERENCES) throw new WorkspaceError(`Give at most ${MAX_REFERENCES} pictures of the design to follow.`, 400);
  return list.map((id) => {
    if (typeof id !== "string" || !/^att_[0-9a-f]{16}$/.test(id)) throw new WorkspaceError("Attach the design again.", 400);
    return id;
  });
}

function images(input) {
  const list = input?.images ?? [];
  if (!Array.isArray(list) || list.length > MAX_IMAGES) {
    throw new WorkspaceError(`Attach at most ${MAX_IMAGES} images.`, 400);
  }
  return list.map((entry) => {
    if (typeof entry !== "string" || !entry.trim()) throw new WorkspaceError("Invalid image.", 400);
    const value = entry.trim();
    if (/^https?:\/\//i.test(value)) {
      let url;
      try {
        url = new URL(value);
      } catch {
        throw new WorkspaceError(`"${value}" isn't a valid URL.`, 400);
      }
      if (value.length > 2000 || !["http:", "https:"].includes(url.protocol)) {
        throw new WorkspaceError(`"${value}" isn't a usable image URL.`, 400);
      }
      return url.href;
    }
    if (!IMAGE_PATH.test(value) || value.split("/").includes("..")) {
      throw new WorkspaceError("Pick one of your site's pictures, or paste a picture's web address starting with https://.", 400);
    }
    return value;
  });
}

// The SEO fields the seo-set command takes, the flag the copy's scripts/seo.js reads for each,
// and the longest value accepted. An empty string removes the field (the site's default applies).
const SEO_FIELDS = {
  metaTitle: { flag: "title", label: "SEO title", max: 200 },
  metaDescription: { flag: "description", label: "Meta description", max: 400 },
  focusKeyword: { flag: "keyword", label: "Focus keyphrase", max: 100 },
  ogImage: { flag: "image", label: "Social image", max: 500 },
  ogImageAlt: { flag: "image-alt", label: "Social image alt text", max: 300 },
  canonical: { flag: "canonical", label: "Canonical URL", max: 500 },
};

function seoFieldFlags(input) {
  const fields = input?.fields;
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) throw new WorkspaceError("Nothing to save.", 400);
  const args = [];
  for (const [name, spec] of Object.entries(SEO_FIELDS)) {
    const value = fields[name];
    if (value === undefined) continue;
    if (typeof value !== "string") throw new WorkspaceError(`${spec.label} must be text.`, 400);
    const clean = value.replace(/\s+/g, " ").trim();
    if (clean.length > spec.max) throw new WorkspaceError(`${spec.label} must be at most ${spec.max} characters.`, 400);
    if (clean.includes("\0")) throw new WorkspaceError(`${spec.label} has an invalid character.`, 400);
    if (name === "ogImage" && clean && !/^(\/(?!\/)|https?:\/\/)\S+$/.test(clean)) {
      throw new WorkspaceError("Pick one of your site's pictures for sharing, or paste a picture's web address starting with https://.", 400);
    }
    if (name === "canonical" && clean && !/^(\/(?!\/)|https?:\/\/)\S+$/.test(clean)) {
      throw new WorkspaceError("The main address must be one of your pages (starting with /) or a full web address starting with https://.", 400);
    }
    // One argv entry: the value can't be read as a separate flag whatever it starts with.
    args.push(`--${spec.flag}=${clean}`);
  }
  if (fields.noindex !== undefined) {
    if (typeof fields.noindex !== "boolean") throw new WorkspaceError("Hide from search engines must be yes or no.", 400);
    args.push(fields.noindex ? "--noindex" : "--index");
  }
  if (!args.length) throw new WorkspaceError("Nothing to save.", 400);
  return args;
}

export const COMMANDS = {
  install: {
    label: "Install dependencies",
    steps: () => [
      {
        file: NODE,
        // --ignore-scripts: the site needs no install scripts, and skipping
        // them avoids running package lifecycle hooks on this server.
        args: [npmCli(), "ci", "--no-audit", "--no-fund", "--ignore-scripts"],
        display: "npm ci --no-audit --no-fund --ignore-scripts",
        timeoutMs: 15 * MINUTE,
      },
    ],
    onSuccess: markInstalled,
  },

  // The deploy workflow's own check. What it finds, passed or failed, is saved for the Publish
  // screen and Claude (site-check.js).
  check: {
    label: "Build and check",
    steps: () => [script("build.js"), script("check.js")],
    // It builds over the preview, without the hidden pages.
    prepare: (key) => clearPreviewStamp(key),
    onEnd: async (key, result) => {
      await saveCheckReport(key, result);
      await scanMissingPages(key).catch(() => {});
    },
  },

  preview: {
    label: "Build preview",
    steps: () => [previewBuild()],
    prepare: (key) => clearPreviewStamp(key),
    // Links to pages that don't exist yet, which the editor then offers to make (MissingPages).
    onEnd: async (key, { exitCode }) => {
      if (exitCode !== 0) return;
      await markPreviewBuilt(key).catch(() => {});
      await scanMissingPages(key).catch(() => {});
    },
  },

  new: {
    label: "New page",
    steps: (input) => {
      if (!NEW_TYPES.includes(input?.type)) throw new WorkspaceError("Pick a page type.", 400);
      const title = text(input, "title", "Title");
      const slug = text(input, "slug", "Slug", { optional: true, max: 70 });
      if (slug && !/^[a-z0-9-]+$/.test(slug)) {
        throw new WorkspaceError("Slug may only use lowercase letters, numbers and '-'.", 400);
      }
      const args = [input.type, title];
      if (flag(input, "draft")) args.push("--draft");
      if (slug) args.push(`--slug=${slug}`);
      return [script("new.js", args)];
    },
  },

  "nav-add": {
    label: "Add navigation item",
    steps: (input) => {
      const label = text(input, "label", "Label", { max: 60 });
      const url = text(input, "url", "URL", { max: 300 });
      if (!url.startsWith("/") && !/^https?:\/\//.test(url)) {
        throw new WorkspaceError("Enter one of your pages (starting with /) or a full web address starting with https://.", 400);
      }
      const args = [label, url];
      const collection = text(input, "collection", "Collection", { optional: true, max: 60 });
      if (collection) {
        if (!/^[A-Za-z0-9-]+$/.test(collection)) {
          throw new WorkspaceError("Collection may only use letters, numbers and '-'.", 400);
        }
        args.push(`--collection=${collection}`);
        const limit = Number(input.limit ?? 8);
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
          throw new WorkspaceError("Limit must be a whole number from 1 to 100.", 400);
        }
        args.push(`--limit=${limit}`);
      } else if (flag(input, "plain")) {
        args.push("--plain");
      }
      return [script("nav.js", args)];
    },
  },

  "nav-remove": {
    label: "Remove navigation item",
    steps: (input) => [script("nav-remove.js", [text(input, "identifier", "Label or URL", { max: 300 })])],
  },

  "page-edit": {
    label: "Edit with the AI",
    claude: true,
    sized: sizeOf,
    // Even the preview asks Claude for the proposed file.
    needsKey: () => true,
    steps: (input) => {
      const args = [markdownPage(input), text(input, "instruction", "Instruction", { max: 4000, multiline: true })];
      // Screenshots of a design to replicate, copied inside .git by prepare.
      const designs = references(input).map((id) => `--reference=${referencePath(id)}`);
      // A whole page designed at high effort, then looked at and improved, can take a while.
      return [script("edit-page.js", [...args, ...designs, ...claudeFlags(input)], 30 * MINUTE)];
    },
    // A stale proposal must never be shown as this preview's result.
    prepare: async (key, input) => {
      for (const id of references(input)) await copyReference(key, id);
      if (flag(input, "dryRun")) await clearProposal(key, [input.page]);
    },
  },

  // The user writes the page's draft by hand; Claude turns it into the finished page.
  "page-generate": {
    label: "Generate page with the AI",
    claude: true,
    sized: sizeOf,
    needsKey: () => true,
    steps: (input) => {
      const args = [markdownPage(input), "--generate"];
      const direction = text(input, "instruction", "Direction", { max: 4000, multiline: true, optional: true });
      if (direction) args.push(direction);
      // A whole page designed at high effort, then looked at and improved, can take a while.
      return [script("edit-page.js", [...args, ...claudeFlags(input)], 30 * MINUTE)];
    },
    prepare: (key, input) => (flag(input, "dryRun") ? clearProposal(key, [input.page]) : undefined),
  },

  // Claude designs the header and footer as a pair (edit-page.js --chrome): one design shown on
  // every page. The menu, button, logo and copyright still come from the site's settings.
  // A new site built from its setup answers (setup-build.js), from the plan saving them wrote. Its
  // steps need the job's env and who pays for its picture, so the route builds them (`withContext`).
  "site-build": {
    label: "Build the site from its setup answers",
    claude: true,
    needsKey: () => true,
    steps: () => [],
    withContext: buildSteps,
  },

  "chrome-design": {
    label: "Design the header and footer with the AI",
    claude: true,
    sized: sizeOf,
    needsKey: () => true,
    steps: (input) => {
      const args = ["--chrome"];
      const direction = text(input, "instruction", "Direction", { max: 4000, multiline: true, optional: true });
      if (direction) args.push(direction);
      if (flag(input, "dryRun")) args.push("--dry-run", `--proposal-out=${PROPOSAL_FILE}`);
      return [script("edit-page.js", args, 20 * MINUTE)];
    },
    // A copied header's logo becomes Look & logo's first, so the new design shows the business's logo.
    prepare: async (key, input) => {
      await adoptHeaderLogo(workspaceDir(key));
      // And its menus, so the new design links to every page the copied one did.
      await adoptCopiedMenu(workspaceDir(key));
      if (flag(input, "dryRun")) await clearProposal(key, [HEADER_PARTIAL, FOOTER_PARTIAL]);
    },
  },

  // An existing HTML page (uploaded into .git by saveHtmlSource) converted into the page's markdown.
  "page-convert": {
    label: "Convert HTML with the AI",
    claude: true,
    needsKey: () => true,
    steps: (input) => {
      const source = text(input, "source", "HTML file", { max: 200 });
      if (!HTML_SOURCE_PATH.test(source)) throw new WorkspaceError("Upload the HTML file again.", 400);
      const args = [markdownPage(input), `--from-html=${source}`];
      // The page is copied as-is with its own CSS, scoped to it, unless markdown is asked for
      // (keepStyles: false). --keep-styles is passed for copies made before that was the default;
      // --markdown is ignored by those copies, whose default was markdown anyway.
      if (input?.keepStyles === false) args.push("--markdown");
      else {
        args.push("--keep-styles", ...cssSources(input).map((css) => `--css=${css}`), ...jsSources(input).map((js) => `--js=${js}`));
        // The page's own header and footer become the site's, on every page (copies that support it).
        if (flag(input, "withHeader")) args.push("--with-header");
        if (flag(input, "withFooter")) args.push("--with-footer");
        // The owner's choice for this page alone: its own header and footer, or the site's.
        if (input?.chrome === "own") args.push("--own-chrome");
        if (input?.chrome === "site") args.push("--site-chrome");
        // A copied website's page keeps its own breadcrumbs and sidebars (copy-website.js; copies that support it).
        if (flag(input, "keepSidebars")) args.push("--keep-sidebars");
      }
      const direction = text(input, "instruction", "Direction", { max: 4000, multiline: true, optional: true });
      if (direction) args.push(direction);
      // Up to three Claude requests (the conversion, a review, a correction) and, with styles kept,
      // a browser check at three widths.
      return [script("edit-page.js", [...args, ...claudeFlags(input)], 45 * MINUTE)];
    },
    prepare: async (key, input) => {
      if (!htmlSourceExists(key, input.source)) throw new WorkspaceError("The uploaded HTML file is gone. Upload it again.", 409);
      if (input?.keepStyles !== false && ![...cssSources(input), ...jsSources(input)].every((file) => htmlSourceExists(key, file))) {
        throw new WorkspaceError("An uploaded CSS or JavaScript file is gone. Upload the files again.", 409);
      }
      if (flag(input, "dryRun")) await clearProposal(key, [input.page]);
    },
  },

  // The whole site built with the pending proposal applied (the user's edited text, `content`, in
  // place of Claude's when given), without touching the files, for "Preview the page".
  "proposal-preview": {
    label: "Build the proposed page",
    steps: () => [script("build.js", [`--proposal=${PROPOSAL_PREVIEW_INPUT}`, `--out=${PROPOSAL_SITE_DIR}`])],
    prepare: (key, input) => prepareProposalPreview(key, input?.content),
  },

  // Markdown outside content/ (the site tree, the schedule, the docs), via the copy's scripts/edit-md.js.
  "md-edit": {
    label: "Edit markdown with the AI",
    claude: true,
    needsKey: () => true,
    steps: (input) => {
      const file = text(input, "file", "File", { max: 300 });
      if (!isEditableMarkdown(file)) {
        throw new WorkspaceError("Pick a markdown file outside content/, dist/ and node_modules/.", 400);
      }
      const args = [file, text(input, "instruction", "Instruction", { max: 4000, multiline: true })];
      if (flag(input, "dryRun")) args.push("--dry-run", `--proposal-out=${PROPOSAL_FILE}`);
      return [script("edit-md.js", args)];
    },
    prepare: (key, input) => (flag(input, "dryRun") ? clearProposal(key, [input.file]) : undefined),
  },

  // SEO (scripts/seo.js): every run also saves the audit where the SEO tab reads it (readSeo in seo.js).
  "seo-audit": {
    label: "Check SEO",
    steps: () => [script("seo.js", [`--report=${SEO_REPORT}`])],
  },

  "seo-set": {
    label: "Save SEO",
    steps: (input) => [script("seo.js", [markdownPage(input), ...seoFieldFlags(input), `--report=${SEO_REPORT}`])],
  },

  // One page (with a preview proposal, mode "seo"), or every page without its own SEO title or
  // description (all: true; force: true for every page). Claude only writes the title, the
  // description and the focus keyphrase.
  "seo-claude": {
    label: "Write SEO with the AI",
    claude: true,
    needsKey: () => true,
    steps: (input) => {
      const direction = text(input, "instruction", "Direction", { max: 2000, multiline: true, optional: true });
      if (flag(input, "all")) {
        const args = ["--all", "--claude"];
        if (direction) args.push(direction);
        if (flag(input, "force")) args.push("--force");
        if (flag(input, "dryRun")) args.push("--dry-run");
        // A request per page, and up to two corrections each.
        return [script("seo.js", [...args, `--report=${SEO_REPORT}`], 30 * MINUTE)];
      }
      const args = [markdownPage(input), "--claude"];
      if (direction) args.push(direction);
      if (flag(input, "dryRun")) args.push("--dry-run", `--proposal-out=${PROPOSAL_FILE}`);
      return [script("seo.js", [...args, `--report=${SEO_REPORT}`])];
    },
    prepare: (key, input) => (flag(input, "dryRun") && !flag(input, "all") ? clearProposal(key, [input.page]) : undefined),
  },

  // Multilingual sites (the copy's scripts/translate.js): each ends by saving the translation
  // status where the Languages tab reads it (readLanguages in languages.js).
  "languages-status": {
    label: "Check translations",
    steps: () => [languagesStatus()],
  },

  "language-add": {
    label: "Add a language",
    steps: (input) => {
      const args = [`--add=${languageCode(input?.code)}`];
      const label = languageLabel(input?.label);
      if (label) args.push(`--label=${label}`);
      return [script("translate.js", args), languagesStatus()];
    },
  },

  // Shown to visitors, or kept for previews only (the language and its translations stay).
  "language-show": {
    label: "Show a language",
    steps: (input) => [script("translate.js", [`--show=${languageCode(input?.code)}`]), languagesStatus()],
  },

  "language-hide": {
    label: "Hide a language",
    steps: (input) => [script("translate.js", [`--hide=${languageCode(input?.code)}`]), languagesStatus()],
  },

  // The language menu on the site: shown on every page or left out, and remembering a visitor's choice.
  "language-menu": {
    label: "Change the language menu",
    steps: (input) => {
      const args = [];
      if (typeof input?.show === "boolean") args.push(`--menu=${input.show ? "on" : "off"}`);
      if (typeof input?.remember === "boolean") args.push(`--remember=${input.remember ? "on" : "off"}`);
      if (!args.length) throw new WorkspaceError("Say what to change: show or remember.", 400);
      return [script("translate.js", args), languagesStatus()];
    },
  },

  "language-remove": {
    label: "Remove a language",
    steps: (input) => [script("translate.js", [`--remove=${languageCode(input?.code)}`]), languagesStatus()],
  },

  // Every page missing in that language (update: true, the outdated ones too), or one page.
  translate: {
    label: "Translate pages with the AI",
    claude: true,
    needsKey: () => true,
    steps: (input) => {
      const args = [languageCode(input?.code)];
      if (input?.page !== undefined) args.push(markdownPage(input));
      if (flag(input, "update")) args.push("--update");
      // A request per page, and a correction when its checks fail.
      return [script("translate.js", args, 30 * MINUTE), languagesStatus()];
    },
  },

  scaffold: {
    label: "Scaffold site tree",
    steps: (input) => {
      const args = [];
      if (flag(input, "dryRun")) args.push("--dry-run");
      if (flag(input, "force")) args.push("--force");
      return [script("scaffold-tree.js", args)];
    },
  },

  schedule: {
    label: "Run scheduled jobs",
    claude: true,
    // The preview prints the prompts instead of calling Claude.
    needsKey: (input) => !flag(input, "dryRun"),
    steps: (input) => [script("scaffold-schedule.js", flag(input, "dryRun") ? ["--dry-run"] : [], 30 * MINUTE)],
  },

  changelog: {
    label: "Regenerate changelog",
    steps: () => [script("changelog.js")],
  },
};

// Only these reach the site's scripts. In particular the server's own secrets
// and the user's GitHub token are never visible to repo code.
// CHROME_PATH lets an HTML conversion's render check find a browser that isn't on PATH.
const PASS_ENV = new Set(
  ["PATH", "SYSTEMROOT", "COMSPEC", "PATHEXT", "WINDIR", "TEMP", "TMP", "TMPDIR", "HOME", "USERPROFILE", "APPDATA", "LOCALAPPDATA", "LANG", "LC_ALL", "CHROME_PATH"],
);

// `model` is the account's Claude model (TWINSTACK_MODEL); copies whose scripts predate it use
// their own site.config.json → automation.model instead. `baseUrl` is the metering proxy's, when
// `anthropicKey` is one of its job tokens (claude-proxy.js) rather than the account's own key.
// `fastModel` (TWINSTACK_FAST_MODEL) is the cheaper model the page editor may use for routine page
// work; only the proxy can route it, so it's passed only with a proxy token. Older scripts ignore it.
// `taskSize` (TWINSTACK_TASK_SIZE, task-size.js) tells the script how big the request is: complex
// work skips the cheaper model, small work may use it without a design to follow.
export function jobEnv(anthropicKey, model, baseUrl = null, fastModel = null, taskSize = null) {
  const env = {};
  for (const [name, value] of Object.entries(process.env)) {
    if (PASS_ENV.has(name.toUpperCase())) env[name] = value;
  }
  env.GIT_TERMINAL_PROMPT = "0";
  env.NO_COLOR = "1";
  env.npm_config_update_notifier = "false";
  if (anthropicKey) {
    env.ANTHROPIC_API_KEY = anthropicKey;
    if (model) env.TWINSTACK_MODEL = model;
    if (fastModel && baseUrl) {
      env.TWINSTACK_FAST_MODEL = fastModel;
      if (taskSize) env.TWINSTACK_TASK_SIZE = taskSize;
    }
    // Lets the server route Claude calls through a proxy (or a mock in tests).
    if (baseUrl ?? process.env.ANTHROPIC_BASE_URL) env.ANTHROPIC_BASE_URL = baseUrl ?? process.env.ANTHROPIC_BASE_URL;
  }
  return env;
}
