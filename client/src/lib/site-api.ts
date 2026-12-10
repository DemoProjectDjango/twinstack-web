// Browser-side client for the site workspace API (proxied to Express by the
// /api rewrite in next.config.ts).

import { claudeStarted } from "./credits-store";

export type Change = { path: string; status: "added" | "modified" | "deleted" | "renamed"; untracked: boolean };

/**
 * A file this browser's unpublished work and someone else's published work both changed in the
 * same places (server/src/publish-sync.js). `text`: `parts` are text both keep (`same`) or the two
 * versions of one place (`mine`/`theirs`); `whole`: one version or the other (a picture, a big
 * file); `removed-here`/`removed-there`: one side removed the file and the other changed it.
 */
export type PublishClash = {
  file: string;
  kind: "text" | "whole" | "removed-here" | "removed-there";
  mine: string | null;
  theirs: string | null;
  parts: ({ same: string } | { mine: string; theirs: string })[] | null;
};

/** `POST …/publish/sync`: brought in by itself (`subjects`, maybe none), or `clashes` to settle first. */
export type PublishSync = {
  status: WorkspaceStatus;
  subjects: string[];
  clashes?: PublishClash[];
  sha?: string;
};

/** How one clash is settled: one whole version, or the combined text. */
export type ClashResolution = { file: string; keep: "mine" | "theirs" } | { file: string; content: string };

export type WorkspaceStatus = {
  owner: string;
  name: string;
  fullName: string;
  htmlUrl: string;
  defaultBranch: string;
  private: boolean;
  branch: string;
  onDefaultBranch: boolean;
  ahead: number | null;
  behind: number | null;
  changes: Change[];
  needsInstall: boolean;
  busy: string | null;
  activeJob: { id: string; command: string; label: string } | null;
  /** "empty" means the site built but has no homepage yet (no pages). */
  build: "none" | "empty" | "ready";
  previewUrl: string | null;
  /** When the preview was last built (ms), from servers that send it. */
  builtAt?: number | null;
  /** Only from POST …/open: whether the preview was built from the files as they are now (false: rebuild it). */
  previewFresh?: boolean;
};

export type Job = {
  id: string;
  command: string;
  label: string;
  status: "running" | "succeeded" | "failed" | "cancelled";
  exitCode: number | null;
  /** Its place in the server's job queue while it waits to start (1 = next); 0 or missing once it runs (older servers send none). */
  queuePosition?: number;
  output: string;
  truncated: boolean;
  next: number;
};

/** `url` is set when the page's frontmatter chooses its address: "/" is the homepage. Older servers send none. */
export type SitePage = {
  file: string;
  slug: string;
  title: string;
  url?: string | null;
  /** Where the site builds it (the page's own url, else its collection's urlPattern). Absent from older servers. */
  address?: string | null;
  draft: boolean;
  date: string | null;
  /** When the page last changed (ISO): its last commit, or its file's time with unsaved changes. Absent from older servers. */
  changed?: string | null;
};

/**
 * The homepage: the page at "/" (index.html in the site tree, content/pages/home.md when scaffolded).
 * Only a server too old to send `url` leaves it to the file name: a home.md without `url: /` is an
 * ordinary page at /home.html.
 */
export const isHomePage = (page: SitePage) => page.url === "/" || (page.url === undefined && page.file === "content/pages/home.md");

/** site.config.json → brand: images are site paths ("/assets/img/…"), "" when not set. */
export type Brand = { logoText: string; logo: string; logoDark: string; logoMark: string; favicon: string };
/** The brand with data: URL previews of its images (null when missing or large); `supported` is false for copies whose templates only show the mark and name. */
/** `headerLogo`: the logo a designed or copied header draws itself (its own <img>), which brand.logo doesn't change. */
export type HeaderLogo = { src: string; alt: string; designed: "claude" | "copied"; preview: string | null; replaceable: boolean };
export type BrandInfo = { brand: Brand; previews: Partial<Record<"logo" | "logoDark" | "logoMark" | "favicon", string | null>>; supported: boolean; headerLogo?: HeaderLogo | null };

/**
 * content/data/navigation.json as the Header & footer tab edits it. Items keep any other fields
 * the file has. A header item is a link, a dropdown (`children`), or a collection menu
 * (`type: "collection"`, which lists that collection's pages itself, up to `limit`). An unlabelled
 * collection entry in a footer column lists the pages as the column's links.
 */
export type NavLink = { label: string; url: string; description?: string; [field: string]: unknown };
export type NavItem = {
  label: string;
  url?: string;
  type?: "collection";
  collection?: string;
  limit?: number;
  children?: NavLink[];
  description?: string;
  [field: string]: unknown;
};
export type FooterColumn = { title: string; links: NavItem[]; [field: string]: unknown };
export type HeaderTheme = "light" | "dark" | "brand";
export type FooterTheme = "dark" | "light" | "brand";
export type MenuLayout = "right" | "center" | "left";
export type HeaderStyle = "bar" | "floating";
export type FooterLayout = "columns" | "centered" | "minimal";
/** The footer's call-to-action strip: shown when it has a button label and link. */
export type FooterCta = { title?: string; text?: string; label: string; url: string };
export type NavAppearance = {
  /**
   * style: "bar" spans the page, "floating" is a rounded bar with space around it. transparent:
   * see-through over the top of the page until scrolled. shrink: lower once scrolled. The last
   * three are absent from older servers, and only copies with `supportsStyles` show them.
   */
  header: { theme: HeaderTheme; layout: MenuLayout; sticky: boolean; style?: HeaderStyle; transparent?: boolean; shrink?: boolean };
  /** `copyright` follows "© <year>"; empty shows the site name and "All rights reserved." */
  footer: {
    theme: FooterTheme;
    showTagline: boolean;
    showContact: boolean;
    copyright: string;
    layout?: FooterLayout;
    showSocial?: boolean;
    cta?: FooterCta | null;
  };
};
export type Navigation = {
  header: { items: NavItem[]; cta: { label: string; url: string; [field: string]: unknown } | null };
  footer: FooterColumn[];
  legal: NavLink[];
  appearance: NavAppearance;
};
/**
 * The header and footer with what the editor needs around them. `supportsAppearance` is false for
 * copies whose header.html, footer.html and content.js predate the appearance settings. `version`
 * must come back with a save. `pages` is every page the site builds (drafts marked), for picking
 * links and spotting ones the build would leave out.
 */
export type NavigationInfo = {
  navigation: Navigation;
  supportsAppearance: boolean;
  /** Claude designed the header / footer: its look is Claude's, so the style switches don't apply. Absent from older servers. */
  designed?: { header: boolean; footer: boolean };
  /**
   * Copied as it was from a converted page (`from`: its HTML file): fixed HTML, so the menu and
   * style settings don't change it until the standard one is put back. Absent from older servers.
   */
  copied?: { header: boolean; footer: boolean; from: string | null };
  /** Published header/footer files that were copied or AI-designed but were replaced in the working copy. */
  replacedDesigned?: string[];
  /** The copy's header and footer have the newer styles (header style, footer layout, social icons, the strip). */
  supportsStyles?: boolean;
  version: string;
  collections: { name: string; label: string }[];
  /** `menu`: the menus the page adds itself to (its frontmatter `menu`), absent from older servers. */
  pages: { url: string; title: string; collection: string; draft: boolean; file?: string; menu?: "header" | "footer" | "both" | null }[];
  /** `social`: which of site.config.json's social links are set (linkedin, x, facebook…). */
  site: { name: string; footerTagline: string; foundedYear: number | string | null; email: string; phone: string; social?: string[] };
};

/** A stylesheet the Styles tab can edit. A declared global stylesheet may not exist yet. */
export type CssFile = { file: string; kind: "site" | "global" | "imported"; declared: boolean; exists: boolean };
export type CssSource = { file: string; exists: boolean; content: string; version: string };

/** Code from another service on the published site (content/data/scripts.json). `place` body is the end of the page. */
export type SiteScript = { name: string; code: string; place: "head" | "body"; pages: "all" | string[]; on: boolean };
export type SiteScripts = { items: SiteScript[]; version: string };

/** A folder of the site's repo on the Files screen. `locked` says why it takes no uploads; `isNew` is the client's: not saved until it has a file. */
export type RepoFolder = { name: string; path: string; locked: string | null; files: { name: string; size: number; address: string }[]; folders: RepoFolder[]; isNew?: boolean };
/** `pages`: the pages made from an HTML file, which have no file in a folder. `home`: the homepage, which can't be removed. */
export type RepoFiles = { folders: RepoFolder[]; pages: { file: string; title: string; address: string; home: boolean }[]; maxBytes: number };

export type Overview = {
  /** `description`: what the business does (site.config.json); older servers don't send it. */
  site: { name: string; url: string; model: string | null; description?: string };
  /** What the owner called the site when creating it (null for older sites); shown until `site.name` is set (`siteTitle`). */
  displayName?: string | null;
  /**
   * pageEditImages: the copy's edit-page.js supports --image and --proposal-out.
   * pageGenerate: it supports --generate (turn a hand-written draft into the finished page).
   * pageConvert: it supports --from-html (convert an existing HTML page into a page).
   * pageConvertStyles: it supports --keep-styles (copy that page as-is with its own CSS).
   * pageConvertScripts: such a copy keeps the page's scripts too, and takes --js uploads.
   * globalCss: --keep-styles applies the site tree's global stylesheets (listed in globalStylesheets).
   * mdEdit: it has scripts/edit-md.js (edit markdown outside content/, listed in markdownFiles).
   * memory: it has scripts/lib/knowledge.js (Claude reads knowledge/notes.md and the work log first).
   * seo: it has scripts/seo.js (the SEO tab). seoTemplate: its base.html renders the tags seo.js sets.
   * Older servers send neither.
   */
  features: {
    pageEditImages: boolean;
    pageGenerate: boolean;
    pageConvert: boolean;
    pageConvertStyles: boolean;
    pageConvertScripts: boolean;
    globalCss: boolean;
    mdEdit: boolean;
    memory: boolean;
    seo?: boolean;
    seoTemplate?: boolean;
    /** Its build.js takes --proposal, so a Claude proposal can be shown as the built page. */
    proposalPreview?: boolean;
    /** Claude can design the header and footer (edit-page.js --chrome). */
    chromeDesign?: boolean;
    /** A conversion can make the page's own header and footer the site's (edit-page.js --with-header / --with-footer). */
    pageConvertChrome?: boolean;
    /** A conversion can keep the page's own header and footer on that page alone (edit-page.js --own-chrome). */
    pageConvertOwnChrome?: boolean;
    /** The conversion can keep a copied page's own breadcrumbs and sidebars (--keep-sidebars). */
    pageConvertSidebars?: boolean;
    /** A page can add itself to the menu or footer (frontmatter `menu`, set with /navigation/page-menu). */
    pageMenus?: boolean;
    /** Its base.html loads the visit counter (assets/js/analytics.js) when site.config.json → analytics has a key. */
    analytics?: boolean;
    /** It has scripts/translate.js: languages can be added and pages translated (the Languages tool). */
    languages?: boolean;
    /** Its base.html shows the code content/data/scripts.json gives a page. */
    customScripts?: boolean;
  };
  /** Markdown files outside content/ that the "md-edit" command may change. Empty without mdEdit. */
  markdownFiles: string[];
  /** Global stylesheets declared in scripts/site-tree.md ("- css/style.css"), kept as styles/global/<path>. Empty without globalCss. */
  globalStylesheets: { path: string; file: string; exists: boolean }[];
  collections: { name: string; dir: string; label: string; pages: SitePage[] }[];
  otherEditable: string[];
};

export type ScheduleJob = {
  location: string;
  title: string;
  date: string;
  description?: string;
  content?: string;
  images?: string[];
  research?: boolean;
  source?: string;
  done?: boolean;
  completedDate?: string;
  [field: string]: unknown;
};

export type FileDiff = Change & { diff: string };

/** One host in GitHub's DNS check for a custom domain. */
export type DomainHealth = {
  host: string;
  isApex: boolean;
  resolves: boolean;
  pointsToGithub: boolean;
  httpsEligible: boolean;
  proxied: boolean;
  caaError: string | null;
};

/** GitHub's DNS check. `pending` while GitHub is still working it out. */
export type DomainCheck = { pending: boolean; domain?: DomainHealth | null; altDomain?: DomainHealth | null };

/** GitHub Pages for a site copy, and its latest deploy on the default branch. */
/**
 * The template's newest commit against the published site's (`GET …/site-update`,
 * server/src/site-update.js). Every push to the template is an update; dates are ISO strings.
 */
export type SiteUpdateInfo = {
  /** When the newest template change the published site has was made; null if none is known. */
  current: { date: string | null } | null;
  latest: { date: string | null } | null;
  available: boolean;
  /** What changed since, in the template's own words (its commit messages, newest first). */
  changes: string[];
  /** There are more changes than `changes` lists. */
  moreChanges: boolean;
  /** The latest thing published is an update, so it can still be undone. */
  undo: { date: string | null } | null;
};

export type Publishing = {
  defaultBranch: string;
  /** "<owner>.github.io": where a custom domain's CNAME record points. */
  pagesHost: string;
  /** The custom domain set in Pages, or null for the github.io address. */
  domain: string | null;
  httpsEnforced: boolean;
  /** GitHub's certificate for the custom domain ("new", "approved", "issued", "errored"…), or null. */
  certificate: string | null;
  private: boolean;
  /** The user is an admin of the repo, so they can turn Pages on. */
  canConfigure: boolean;
  enabled: boolean;
  /** Pages builds with the repo's deploy workflow (not by publishing a branch as-is). */
  usesActions: boolean;
  url: string | null;
  /** The pushed deploy.yml publishes under /<repo>; older copies need the template's files. */
  workflowReady: boolean;
  run: {
    status: string;
    conclusion: string | null;
    url: string;
    commit: string | null;
    createdAt: string;
  } | null;
};

/** Claude's complete proposed page from a preview run. */
export type Proposal = {
  file: string;
  /**
   * "edit": a page changed by an instruction. "generate": written from the page's own draft.
   * "convert": converted from an uploaded HTML page. "markdown": a markdown file outside
   * content/ changed by an instruction.
   */
  mode: "edit" | "generate" | "convert" | "markdown" | "seo" | "chrome";
  /** The file as it is on disk now, to diff the proposal against. Null if it's gone. */
  original: string | null;
  instruction: string;
  images: string[];
  /** The HTML file a converted page came from (its name), or null. */
  source: string | null;
  /**
   * Other files applying writes: a converted page's own stylesheet and scripts, or the shared data
   * files (content/data/*.json) an edit of a page like the homepage changes. `original` is the file's
   * current text, null if it doesn't exist yet (older servers send none).
   */
  files: { file: string; content: string; original?: string | null }[];
  /**
   * The site built with this proposal applied ("proposal-preview"): `url` opens the page in the
   * sandboxed preview, `edited` when it was built from the user's edited text. Null until built.
   */
  preview?: { url: string; edited: boolean; builtAt: string } | null;
  /** For mode "seo" (the SEO tab's suggestion for a page): the fields Claude suggests. Older servers send none. */
  seo?: SeoSuggestion | null;
  /** What an HTML conversion tested before showing this ("attempt 1: …", "pass 2, 1280px wide: …"). */
  checks: string[];
  /** Claude's summary of the change, recorded in the work log when it's applied. */
  summary: string[];
  content: string;
  /** Checks that failed: the script wouldn't have written this version itself. */
  problems: string[];
  /** Worth a look, but not blocking. */
  warnings: string[];
  createdAt: string | null;
};

/**
 * Claude's memory of earlier work: one entry per kept change, oldest first
 * ("- <date> · <command> · <file> · <instruction>", then any summary points on
 * their own "  - " lines, all in one string). Only the newest `sent` entries go
 * to Claude. `available` is false for copies whose scripts predate it.
 */
export type Memory = { available: boolean; lines: string[]; sent: number };

/** A page's own SEO fields (frontmatter); "" means not set, so the site's default applies. */
export type SeoFields = {
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  ogImage: string;
  ogImageAlt: string;
  canonical: string;
  noindex: boolean;
};
export type SeoSuggestion = Pick<SeoFields, "metaTitle" | "metaDescription" | "focusKeyword">;
export type SeoIssue = { level: "error" | "warning" | "tip" | "note"; field: string; message: string };
/** One page in the copy's SEO audit (scripts/seo.js --report). `seo` is what search engines get. */
export type SeoPage = {
  file: string;
  url: string;
  absoluteUrl: string;
  collection: string;
  title: string;
  draft: boolean;
  date: string | null;
  fields: SeoFields;
  seo: {
    title: string;
    /** The title when metaTitle is empty, from the site's title template. */
    defaultTitle: string;
    description: string;
    /** The description when metaDescription is empty: the page's description, or the start of its text. */
    defaultDescription: string;
    descriptionSource: "seo" | "page" | "body";
    socialTitle: string;
    image: string;
    imagePath: string;
    /** The social image when ogImage is empty: the page's image, or the site's default. Older copies send none. */
    defaultImagePath?: string;
    imageAlt: string;
    canonical: string;
    robots: string;
    type: "article" | "website";
  };
  score: number;
  issues: SeoIssue[];
};
export type SeoReport = {
  createdAt: string;
  site: { name: string; shortName: string; url: string };
  summary: { pages: number; average: number; errors: number; warnings: number };
  pages: SeoPage[];
};
/**
 * The SEO tab's data. `available`: the copy has scripts/seo.js. `template`: its base.html renders
 * the tags. `report` is the latest audit (null before the first), `stale` once a page changed since.
 */
export type SeoInfo = { available: boolean; template: boolean; report: SeoReport | null; stale: boolean };

/** A page a problem is about. */
export type ProblemPage = { file: string; title: string };

/**
 * One problem the site check found (server/src/site-check.js): the deploy runs the same check, so
 * while any is left the live site doesn't update.
 */
export type SiteProblem =
  | {
      kind: "missing-link";
      message: string;
      /** Where the link points, e.g. "/" or "/pricing.html". */
      href: string;
      /**
       * home: the site has no homepage. listing: a collection has no listing page (`listing`).
       * hidden: the page is hidden (`hiddenPage`). page: no such page. file: no such image or file.
       */
      /** "index": a link to /index.html (or /x/index.html), whose page exists, that an older check counts as missing. */
      target: "home" | "listing" | "hidden" | "page" | "file" | "index";
      hiddenPage?: ProblemPage;
      listing?: { collection: string; label: string };
      /** The page the link is on, or null if it couldn't be matched. */
      page: (ProblemPage & { url: string }) | null;
      /** In the page's own text; otherwise the site's design makes it (logo, menu, footer, a layout or shared data). */
      inPageText: boolean;
    }
  | { kind: "duplicate"; message: string; url: string; pages: ProblemPage[] }
  | { kind: "no-date"; message: string; page: ProblemPage }
  /** A page cut off by a tag that's never closed (`element`: "<textarea>", "a comment (<!--)"), which hides the rest of it. */
  | { kind: "cut-off"; message: string; element: string; page: ProblemPage | null }
  | { kind: "other"; message: string };

/** What GitHub has that the editor doesn't, from outside the editor (server/src/github-changes.js). */
export type IncomingChanges = {
  sha: string;
  commits: { sha: string; author: string; date: string; subject: string }[];
  moreCommits: number;
  files: { path: string; status: "added" | "removed" | "changed"; kind: string }[];
  moreFiles: number;
  overlap: string[];
  needsPublish: boolean;
};

export type SiteCheckReport = {
  checkedAt: string;
  /** Passed: nothing stops the live site from updating. */
  ok: boolean;
  /** The site couldn't be built, so the check never ran; `failure` has the error. */
  buildFailed: boolean;
  failure: string | null;
  problems: SiteProblem[];
  /** Problems beyond the first 100, left out. */
  moreProblems: number;
  warnings: string[];
};

/** The latest check and whether it's current: `fresh` is false once a file changed since. */
/** Sample items the AI put on pages for the owner to replace (data-sample), by page. */
export type SampleContent = { total: number; pages: { title: string; url: string | null; count: number }[] };
export type SiteCheck = { report: SiteCheckReport | null; fresh: boolean; samples?: SampleContent | null };

/**
 * A page the site links to but doesn't have, found after the last build (server/src/missing-pages.js).
 * kind: home (no homepage), listing (a collection's listing page, `collection`), page (anything else).
 */
export type MissingPage = {
  href: string;
  kind: "home" | "listing" | "page";
  collection?: string;
  /** The text of the first link to it, "" if it had none. */
  label: string;
  /** The pages that link to it. `file` is null for a built page the editor couldn't match. */
  from: { url: string; file: string | null; title: string }[];
};

/** A page as the link scan names it. */
export type ScannedPage = { file: string; title: string; url: string };

/**
 * The last build's link scan. `unlinked`: visible pages no other page links to (not the homepage).
 * `duplicates`: groups of pages at one address, of which only one shows. Both absent from older servers.
 */
export type MissingPages = {
  report: { scannedAt: string; missing: MissingPage[]; unlinked?: ScannedPage[]; duplicates?: (ScannedPage & { draft: boolean })[][] } | null;
  fresh: boolean;
};

/**
 * What a step in the Ask Claude panel's "Next steps" does (server/src/next-steps.js): sends `prompt`
 * to Claude, puts it in the message box for the owner to finish (facts only they know), or opens a screen.
 */
export type NextStepAction = { type: "send"; prompt: string } | { type: "fill"; prompt: string } | { type: "open"; section: string };

/** One thing the site still needs, in plain words. `counts`: part of `progress` (publishing isn't). */
export type NextStep = { id: string; title: string; why: string; done: boolean; counts: boolean; action: NextStepAction | null };

/** The site's next steps. `linksChecked`: false until a build has scanned the links. */
export type NextSteps = { steps: NextStep[]; progress: { done: number; total: number }; linksChecked: boolean };

/** An uploaded HTML page, saved inside .git for the "page-convert" command. */
export type HtmlSource = {
  source: string;
  name: string;
  bytes: number;
  /** The stylesheets uploaded with it, for keeping its styles. */
  css: { source: string; name: string; bytes: number }[];
  /** The scripts uploaded with it (the ones the page loads from its own files). Older servers send none. */
  js?: { source: string; name: string; bytes: number }[];
};

/** A page's markdown; `version` must come back with a save. */
export type PageSource = { file: string; content: string; version: string };

/** The two ways Claude works on a page's own text in the page editor. */
export type EditMode = "generate" | "edit";

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** `shape` is `data` with an example item in each empty list, so the form knows what to add (older servers send none). */
export type StaticSection = { id: string; label: string; file: string; description: string; data: Json; shape?: Json };

/** URL of an image under assets/img/ in the workspace, for thumbnails. */
export function workspaceImageUrl(owner: string, repo: string, path: string) {
  return workspacePath(owner, repo, `/images/file?path=${encodeURIComponent(path)}`);
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
  }

  get reauth() {
    return this.code === "reauth_required";
  }

  get needsAnthropicKey() {
    return this.code === "anthropic_key_required";
  }

  get outOfCredits() {
    return this.code === "credits_exhausted";
  }
}

// Requests that may start Claude: the credits badge follows the run from then on.
const STARTS_CLAUDE = /\/(commands\/[^/]+|assistant\/messages|site-update|languages\/text)$/;

// Runs before every request that changes something (not job polling or cancelling): the site
// editor uses it to stop its own preview rebuild, which would otherwise hold the workspace lock.
let beforeChange: (() => Promise<void>) | null = null;

export function setBeforeChange(hook: (() => Promise<void>) | null) {
  beforeChange = hook;
}

// Waits before retrying a read when the API didn't answer at all: it's usually restarting for a moment.
// About 10 seconds in all: long enough for the API to restart after a deploy.
const READ_RETRY_DELAYS_MS = [400, 800, 1500, 2500, 4000];

export async function api<T>(path: string, { method = "GET", body }: { method?: string; body?: unknown } = {}): Promise<T> {
  if (method !== "GET" && beforeChange && !path.startsWith("/api/jobs/")) await beforeChange();
  let res: Response | null = null;
  // Whatever the API sent back (the shape varies by route), as res.json() gives it.
  let data: Awaited<ReturnType<Response["json"]>> = {};
  for (let attempt = 0; ; attempt++) {
    let reached = true;
    try {
      res = await fetch(path, {
        method,
        headers: body === undefined ? undefined : { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      data = await res.json().catch(() => ({}));
      // The Next.js proxy's own 5xx (the API is down or restarting) has no JSON error from the API.
      reached = !(res.status >= 500 && typeof data.error !== "string");
    } catch {
      reached = false;
    }
    // Only reads are tried again: a change may have been made before the connection dropped.
    if (reached || method !== "GET" || attempt >= READ_RETRY_DELAYS_MS.length) break;
    await new Promise((resolve) => setTimeout(resolve, READ_RETRY_DELAYS_MS[attempt]));
  }
  if (!res) throw new ApiError("We couldn't reach Twinstack. Check your internet connection, then try again.", 0);
  if (method !== "GET" && STARTS_CLAUDE.test(path) && (res.ok || res.status === 402)) claudeStarted();
  if (!res.ok) {
    const code = typeof data.error === "string" && /^[a-z_]+$/.test(data.error) ? data.error : undefined;
    // Owners never see a raw status or error code: a code without its own message gets plain words.
    const text = typeof data.error === "string" && !code ? data.error : undefined;
    const message =
      data.message ??
      (code === "reauth_required"
        ? "Twinstack needs you to reconnect your GitHub account. It only takes a moment."
        : (text ??
          // No answer from the API itself: the proxy in front of it (Nginx, Next.js) answered instead.
          (res.status >= 500
            ? "Twinstack is taking a short break. Wait a few seconds, then try again. Your saved work is safe."
            : "That didn't work. Please try again in a moment.")));
    throw new ApiError(message, res.status, code);
  }
  return data as T;
}

export function workspacePath(owner: string, repo: string, rest = "") {
  return `/api/workspaces/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}${rest}`;
}

/* ---------------------------------------------------------------- analytics */

// The site's visits (GET/POST …/analytics, server/src/analytics.js). Only the site's creator gets
// any of it: everyone else gets 404, and GET …/analytics/access says whether to show the screen.

export type AnalyticsSettings = {
  /** The copy's base.html loads the visit counter (else it needs the site update). */
  supported: boolean;
  enabled: boolean;
  /** The working copy's site.config.json has the counter: published, the live pages count visits. */
  configured: boolean;
  /** The site's counter sends to an older address of this server (PUBLIC_API_URL changed). */
  endpointChanged?: boolean;
  endpoint: string;
  /** The server has no PUBLIC_API_URL, so published pages can't reach it. */
  localEndpoint: boolean;
  hosts: string[];
  hasData: boolean;
  retentionDays: number;
  /** Add to the site's address once to stop counting that browser's visits. */
  ignoreParam: string;
  siteUrl: string | null;
};

export type AnalyticsRow = { name: string; count: number };
export type AnalyticsTotals = { visitors: number; pageviews: number; singlePage: number };

/** Narrows the whole report to the visitors who opened `page` and came from `source`, on that device, browser, system and time zone. */
export type AnalyticsFilterField = "page" | "source" | "device" | "browser" | "os" | "zone";
export type AnalyticsFilters = Partial<Record<AnalyticsFilterField, string>>;

/** Visitors and page views in the last `minutes`, and the latest visit (GET …/analytics/live). */
export type AnalyticsLive = { minutes: number; visitors: number; pageviews: number; last: { at: string; path: string; notFound: boolean } | null };

export type AnalyticsReport = {
  /**
   * The period: its preset ("today", "yesterday", "7", "30", "90", "365", "month", "lastmonth" or
   * "custom"), how many days, its first and last day (local dates) and whether it runs to now.
   */
  period: { preset: string; days: number; first: string; last: string; current: boolean };
  /** How `series` is grouped: by hour today, by day for 7 and 30 days, by week (from Monday) after that. */
  unit: "hour" | "day" | "week";
  /** The time zone days and hours are in (the owner's). */
  zone: string;
  filters: AnalyticsFilters;
  from: string;
  to: string;
  totals: AnalyticsTotals;
  previous: AnalyticsTotals;
  /** Every bucket of the period: `start` (an instant), its local `date`, and `hour` (0–23) today. */
  series: { start: string; date: string; hour?: number; visitors: number; pageviews: number }[];
  pages: { path: string; pageviews: number; visitors: number; clicks: number }[];
  entries: { path: string; count: number }[];
  sources: { name: string; channel: "direct" | "search" | "social" | "ai" | "campaign" | "other"; count: number }[];
  campaigns: { source: string | null; medium: string | null; campaign: string | null; count: number }[];
  devices: AnalyticsRow[];
  browsers: AnalyticsRow[];
  systems: AnalyticsRow[];
  /** Visitors' time zones ("Europe/London"), the only location the counter has. */
  zones: AnalyticsRow[];
  notFound: { path: string; hits: number; last: string; referrers: string[] }[];
  clicks: { kind: "phone" | "email" | "whatsapp" | "link"; target: string | null; count: number }[];
};

export type AnalyticsView = { settings: AnalyticsSettings; report: AnalyticsReport | null };
