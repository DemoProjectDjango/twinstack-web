import { githubFetch, readRepoFile } from "./github.js";
import { getSiteDisplayName } from "./db.js";
import { isSiteCopy } from "./sites.js";
import { WorkspaceError } from "./workspace.js";

// Publishing a site copy with GitHub Pages. The copy's own
// .github/workflows/deploy.yml builds and deploys every push to its default
// branch; this module turns Pages on (source: GitHub Actions), reports the
// live URL and the latest deploy, and can start a deploy by hand.

export const DEPLOY_WORKFLOW = "deploy.yml";
const WORKFLOW_PATH = `.github/workflows/${DEPLOY_WORKFLOW}`;
// Files a copy needs from the template to publish under /<repo> on github.io.
// Copies made before that support get them with "Update publishing files". The template's
// build.js and check.js import scripts/lib/seo.js, so it goes with them.
export const PUBLISHING_FILES = [WORKFLOW_PATH, "scripts/build.js", "scripts/check.js", "scripts/lib/content.js", "scripts/lib/seo.js"];

async function json(path, accessToken, options) {
  const res = await githubFetch(path, accessToken, options);
  const body = res.status === 204 ? null : await res.json().catch(() => null);
  return { res, body };
}

/** GitHub's own explanation of a refused request, e.g. a plan without Pages for private repos. */
// GitHub's own wording stays in the server log; owners get the plain fallback.
function githubMessage(body, fallback) {
  if (body?.message) console.warn(`GitHub refused: ${body.message}`);
  return fallback;
}

/**
 * Whether Pages is on, its URL, the latest deploy run on the default branch,
 * and whether the copy's pushed workflow can publish under /<repo>.
 */
// The template's site name; a copy still showing it hasn't been named, so the dashboard uses the repo name.
const UNNAMED_SITE = "My Website";

/**
 * What a site card on the dashboard shows: the site's own name (`site.config.json` → `name`; while
 * that's still the template's, the name it was created with, else null), and whether it's live, with its address. `status` is `live`,
 * `publishing`, `failed` (the latest publish didn't work; an earlier one may still be live) or
 * `unpublished`. Null when the repo isn't a site copy.
 */
export async function getSiteSummary(accessToken, fullName) {
  const repo = await json(`/repos/${fullName}`, accessToken);
  if (repo.res.status === 404) return null;
  if (!repo.res.ok) throw new Error(`GitHub GET repo failed with ${repo.res.status}`);
  if (!(await isSiteCopy({ id: repo.body.id, fullName: repo.body.full_name }))) return null;
  const branch = encodeURIComponent(repo.body.default_branch);

  const [pages, runs, configText, displayName] = await Promise.all([
    json(`/repos/${fullName}/pages`, accessToken),
    json(`/repos/${fullName}/actions/workflows/${DEPLOY_WORKFLOW}/runs?branch=${branch}&per_page=1`, accessToken),
    readRepoFile(accessToken, fullName, "site.config.json").catch(() => null),
    getSiteDisplayName(repo.body.id),
  ]);

  let name = null;
  try {
    const value = JSON.parse(configText ?? "null")?.name;
    if (typeof value === "string" && value.trim() && value.trim() !== UNNAMED_SITE) name = value.trim();
  } catch {
    // A broken config just means no name.
  }

  const run = runs.res.ok ? runs.body?.workflow_runs?.[0] : null;
  const status = !pages.res.ok || !run
    ? "unpublished"
    : run.status !== "completed"
      ? "publishing"
      : run.conclusion === "success"
        ? "live"
        : "failed";
  return { name: name ?? displayName, status, url: pages.res.ok ? (pages.body.html_url ?? null) : null };
}

export async function getPublishing(accessToken, fullName) {
  const repo = await json(`/repos/${fullName}`, accessToken);
  if (repo.res.status === 404) throw new WorkspaceError("We couldn't find this site. It may have been removed or renamed on GitHub.", 404);
  if (!repo.res.ok) throw new Error(`GitHub GET repo failed with ${repo.res.status}`);
  const branch = repo.body.default_branch;

  const [pages, runs, workflow] = await Promise.all([
    json(`/repos/${fullName}/pages`, accessToken),
    json(
      `/repos/${fullName}/actions/workflows/${DEPLOY_WORKFLOW}/runs?branch=${encodeURIComponent(branch)}&per_page=1`,
      accessToken,
    ),
    readRepoFile(accessToken, fullName, WORKFLOW_PATH),
  ]);

  const run = runs.res.ok ? runs.body?.workflow_runs?.[0] : null;
  return {
    defaultBranch: branch,
    // What a custom domain's CNAME record points at.
    pagesHost: `${(repo.body.owner?.login ?? fullName.split("/")[0]).toLowerCase()}.github.io`,
    domain: pages.res.ok ? (pages.body.cname ?? null) : null,
    httpsEnforced: pages.res.ok ? Boolean(pages.body.https_enforced) : false,
    // GitHub's certificate for the custom domain: "new", "authorization_pending", "approved", "issued", "errored"…
    certificate: pages.res.ok ? (pages.body.https_certificate?.state ?? null) : null,
    private: repo.body.private,
    canConfigure: Boolean(repo.body.permissions?.admin),
    enabled: pages.res.ok,
    // "legacy" means Pages publishes a branch as-is, which skips the build.
    usesActions: pages.res.ok && pages.body?.build_type === "workflow",
    url: pages.res.ok ? pages.body.html_url : null,
    // The copy's deploy.yml on the default branch passes BASE_PATH to the build.
    workflowReady: Boolean(workflow?.includes("BASE_PATH")),
    // No deploy has ever run on the default branch (or GitHub hasn't registered the workflow):
    // the site was never published, so ensurePublished starts one.
    neverDeployed: Boolean(workflow?.includes("BASE_PATH")) && !run,
    run: run
      ? {
          status: run.status, // queued | in_progress | completed | …
          conclusion: run.conclusion, // success | failure | cancelled | … (null while running)
          url: run.html_url,
          commit: run.head_sha?.slice(0, 7) ?? null,
          createdAt: run.created_at,
        }
      : null,
  };
}

/** Turns Pages on with GitHub Actions as its source, or switches an existing Pages site to it. */
export async function enablePages(accessToken, fullName) {
  let result = await json(`/repos/${fullName}/pages`, accessToken, { method: "POST", body: { build_type: "workflow" } });
  if (result.res.status === 409) {
    // Already on, publishing from a branch: switch it to the workflow.
    result = await json(`/repos/${fullName}/pages`, accessToken, { method: "PUT", body: { build_type: "workflow" } });
  }
  if (!result.res.ok) {
    throw new WorkspaceError(githubMessage(result.body, "We couldn't turn on publishing for this site. Please try again in a moment."), 422);
  }
}

/** A bare host name ("www.example.com"), from whatever the user typed; throws if it isn't one. */
export function normalizeDomain(input) {
  if (typeof input !== "string") throw new WorkspaceError("Enter a domain.", 400);
  const host = input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/\.$/, "");
  const label = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;
  const labels = host.split(".");
  if (host.length > 253 || labels.length < 2 || !labels.every((l) => label.test(l)) || /^\d+$/.test(labels.at(-1))) {
    throw new WorkspaceError(`"${input.trim()}" isn't a domain name like www.example.com.`, 400);
  }
  if (host.endsWith(".github.io")) throw new WorkspaceError("That's a github.io address, not a custom domain.", 400);
  return host;
}

/**
 * Sets the Pages custom domain (null removes it), then redeploys so the site
 * is built for its new address: the workflow reads the domain back from Pages.
 */
export async function setDomain(accessToken, fullName, domain) {
  const result = await json(`/repos/${fullName}/pages`, accessToken, { method: "PUT", body: { cname: domain } });
  if (!result.res.ok) {
    throw new WorkspaceError(githubMessage(result.body, "We couldn't save that domain. Check it's spelled correctly, then try again."), 422);
  }
  const after = await getPublishing(accessToken, fullName);
  let redeployed = false;
  if (after.workflowReady) {
    await startDeploy(accessToken, fullName, after.defaultBranch);
    redeployed = true;
  }
  return { ...after, redeployed };
}

/** Turns "Enforce HTTPS" on or off. GitHub refuses until the domain's certificate exists. */
export async function setHttps(accessToken, fullName, enforced) {
  const result = await json(`/repos/${fullName}/pages`, accessToken, {
    method: "PUT",
    body: { https_enforced: Boolean(enforced) },
  });
  if (!result.res.ok) {
    throw new WorkspaceError(githubMessage(result.body, "We couldn't change the secure connection setting yet. If you just added your domain, wait a little while, then try again."), 422);
  }
  return getPublishing(accessToken, fullName);
}

/**
 * GitHub's DNS check for the custom domain. `pending` while GitHub is still
 * working it out (it answers 202 at first; ask again a few seconds later).
 */
export async function checkDomain(accessToken, fullName) {
  const result = await json(`/repos/${fullName}/pages/health`, accessToken);
  if (result.res.status === 202) return { pending: true };
  if (!result.res.ok) {
    throw new WorkspaceError(githubMessage(result.body, "We couldn't check your domain just now. Please try again in a moment."), 422);
  }
  const summary = (d) =>
    d && {
      host: d.host,
      isApex: Boolean(d.is_apex_domain),
      resolves: Boolean(d.dns_resolves),
      pointsToGithub: Boolean(d.is_pointed_to_github_pages_server),
      httpsEligible: Boolean(d.is_https_eligible),
      // Cloudflare's orange-cloud proxy hides GitHub's servers and blocks the certificate.
      proxied: Boolean(d.is_proxied || d.is_cloudflare_ip),
      caaError: d.caa_error ?? null,
    };
  return { pending: false, domain: summary(result.body?.domain), altDomain: summary(result.body?.alt_domain) };
}

const dispatch = (accessToken, fullName, branch) =>
  json(`/repos/${fullName}/actions/workflows/${DEPLOY_WORKFLOW}/dispatches`, accessToken, { method: "POST", body: { ref: branch } });

/**
 * Runs the deploy workflow on the default branch now. When GitHub won't (Actions switched off for
 * the repository, or the workflow never registered because the repository was made by pushing many
 * branches at once), it switches Actions on and registers the workflow with an empty commit on the
 * branch, whose push runs the deploy (on: push).
 */
export async function startDeploy(accessToken, fullName, branch) {
  let result = await dispatch(accessToken, fullName, branch);
  if (result.res.ok) return;
  await json(`/repos/${fullName}/actions/permissions`, accessToken, { method: "PUT", body: { enabled: true, allowed_actions: "all" } }).catch(() => null);
  await json(`/repos/${fullName}/actions/workflows/${DEPLOY_WORKFLOW}/enable`, accessToken, { method: "PUT" }).catch(() => null);
  result = await dispatch(accessToken, fullName, branch);
  if (result.res.ok) return;
  const ref = await json(`/repos/${fullName}/git/ref/heads/${encodeURIComponent(branch)}`, accessToken);
  const head = ref.res.ok ? ref.body?.object?.sha : null;
  const commit = head ? await json(`/repos/${fullName}/git/commits/${head}`, accessToken) : null;
  const made = commit?.res.ok
    ? await json(`/repos/${fullName}/git/commits`, accessToken, { method: "POST", body: { message: "Publish the site", tree: commit.body.tree.sha, parents: [head] } })
    : null;
  const moved = made?.res.ok
    ? await json(`/repos/${fullName}/git/refs/heads/${encodeURIComponent(branch)}`, accessToken, { method: "PATCH", body: { sha: made.body.sha } })
    : null;
  if (moved?.res.ok) return;
  throw new WorkspaceError(
    "GitHub didn't start publishing. On GitHub, open this site's repository, then Settings → Actions → General, choose \"Allow all actions\" and save; then publish again.",
    422,
  ).shown();
}

// Sites checked for a first deploy recently (fullName → time): the status is polled often.
const firstDeployTried = new Map();

/**
 * A site that has never been published (neverDeployed) while Pages is on gets its first deploy
 * started, at most every 10 minutes. Returns the status, with `deployStarted` when it did.
 */
export async function ensurePublished(accessToken, fullName, status) {
  if (!status.neverDeployed || !status.canConfigure || status.private) return status;
  const last = firstDeployTried.get(fullName) ?? 0;
  if (Date.now() - last < 10 * 60_000) return status;
  firstDeployTried.set(fullName, Date.now());
  try {
    // Pages with GitHub Actions as its source, then the first deploy.
    if (!status.enabled || !status.usesActions) await enablePages(accessToken, fullName);
    await startDeploy(accessToken, fullName, status.defaultBranch);
    console.info(`Started the first deploy of ${fullName}, which had never been published.`);
    return { ...status, deployStarted: true };
  } catch (err) {
    console.warn(`Couldn't start the first deploy of ${fullName}: ${err.message}`);
    return { ...status, deployProblem: err.message };
  }
}

/**
 * Where the site is published: `url` (its Pages address, null while Pages is off) and `hosts`, the
 * host names its pages are served from: the github.io address and the custom domain, with or
 * without "www." (GitHub redirects between them).
 */
export async function getPublishedHosts(accessToken, fullName) {
  const pages = await json(`/repos/${fullName}/pages`, accessToken);
  if (!pages.res.ok) return { url: null, hosts: [] };
  const hosts = new Set();
  let url = null;
  try {
    if (pages.body?.html_url) {
      url = new URL(pages.body.html_url).href;
      hosts.add(new URL(url).hostname.toLowerCase());
    }
  } catch {
    // No usable address yet.
  }
  hosts.add(`${fullName.split("/")[0].toLowerCase()}.github.io`);
  const domain = pages.body?.cname?.toLowerCase();
  if (domain) {
    hosts.add(domain);
    hosts.add(domain.startsWith("www.") ? domain.slice(4) : `www.${domain}`);
  }
  return { url, hosts: [...hosts] };
}

/**
 * After a publish pushed `commit` to the default branch: if GitHub hasn't started a deploy of it
 * within about a minute (its push never ran the workflow, as on sites made by an older builder),
 * one is started. Runs in the background; never throws.
 */
export function watchDeploy(accessToken, fullName, commit) {
  const check = async () => {
    try {
      const repo = await json(`/repos/${fullName}`, accessToken);
      const branch = repo.body?.default_branch;
      if (!branch) return;
      for (let i = 0; i < 6; i++) {
        await new Promise((r) => setTimeout(r, 15_000));
        const runs = await json(`/repos/${fullName}/actions/runs?branch=${encodeURIComponent(branch)}&head_sha=${commit}&per_page=1`, accessToken);
        if (runs.res.ok && (runs.body?.total_count ?? 0) > 0) return;
      }
      // The branch moved on since: that newer push is the one that counts.
      const head = await json(`/repos/${fullName}/git/ref/heads/${encodeURIComponent(branch)}`, accessToken);
      if (head.body?.object?.sha && head.body.object.sha !== commit) return;
      console.info(`No deploy started for ${fullName} ${commit.slice(0, 7)}: starting it.`);
      const pages = await json(`/repos/${fullName}/pages`, accessToken);
      if (!pages.res.ok || pages.body?.build_type !== "workflow") await enablePages(accessToken, fullName).catch(() => {});
      await startDeploy(accessToken, fullName, branch);
    } catch (err) {
      console.warn(`Couldn't make sure ${fullName} deployed: ${err.message}`);
    }
  };
  void check();
}
