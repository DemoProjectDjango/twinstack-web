// estimate_cost: what a planned piece of work will cost the owner in credits, before any of it
// runs, so the assistant can answer "how much will it cost?" with real numbers instead of a guess
// (and warn before a big job). Each step is priced from what the same kind of job has actually cost
// on Twinstack lately (claudeUsage, every account, recomputed at most hourly): the typical cost is
// the middle of those jobs and the high end their 90th percentile. With too few recent jobs of a
// kind it falls back to DEFAULTS, which came from the same data in December 2026. Changes made
// without a model (edit_file, the menu, site details, hiding a page…) are free; the assistant's own
// reply is always added, since every message costs a little.

import { getCredits, recentJobCosts } from "../db.js";
import { pictureCredits } from "../images.js";

const HOUR = 60 * 60_000;
const WINDOW_DAYS = 120;
// Fewer recent jobs than this and the defaults are steadier than the data.
const MIN_JOBS = 8;

export const SIZES = ["small", "standard", "complex"];

// Changes no model makes: they cost nothing beyond the assistant's reply.
export const FREE_TOOLS = new Set([
  "edit_file",
  "write_file",
  "move_file",
  "remove_file",
  "delete_page",
  "set_page_hidden",
  "update_menu_and_footer",
  "update_site_details",
  "update_logo_settings",
  "update_site_scripts",
  "update_stylesheet",
  "update_notes_for_claude",
  "update_site_plan",
  "create_missing_pages",
  "append_blocks_from_attachment",
  "add_file_to_site",
  "create_pdf",
  "undo_changes",
  "check_site",
  "publish_changes",
  "schedule_page",
]);

// Which job a change tool runs (its claudeUsage command), and the fallback costs per size.
const JOBS = {
  edit_page: "page-edit",
  create_page: "page-edit",
  design_header_and_footer: "chrome-design",
  convert_page_from_html: "page-convert",
  copy_website: "page-convert",
  write_search_text_for_all_pages: "seo-claude",
  update_page_search_settings: "seo-claude",
};
const DEFAULTS = {
  "page-edit": { small: [150, 1000], standard: [1000, 2500], complex: [2200, 4000] },
  "chrome-design": { small: [150, 2000], standard: [800, 2500], complex: [2600, 4600] },
  // copy_website also checks and fixes each copied page, so it's priced above a bare conversion.
  "page-convert": { small: [20, 200], standard: [20, 200], complex: [100, 400] },
  "seo-claude": { small: [40, 100], standard: [40, 100], complex: [40, 100] },
  reply: [300, 1000],
};
const PER_PAGE = new Set(["copy_website", "write_search_text_for_all_pages", "convert_page_from_html"]);

let cache = null;

const fast = (row) => row.models.some((m) => /^(deepseek|gpt)/i.test(m ?? ""));
const quantile = (sorted, p) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))];
const pair = (rows, low, high) => {
  if (rows.length < MIN_JOBS) return null;
  const sorted = rows.map((r) => r.credits).sort((a, b) => a - b);
  return [quantile(sorted, low), quantile(sorted, high)];
};

/** Typical and high costs per job and size from recent history; null entries fall back to DEFAULTS. */
async function history() {
  if (cache && Date.now() - cache.at < HOUR) return cache.table;
  const rows = await recentJobCosts(new Date(Date.now() - WINDOW_DAYS * 24 * HOUR)).catch(() => []);
  const table = { reply: pair(rows.filter((r) => r.kind === "assistant"), 0.5, 0.9) };
  for (const command of new Set(Object.values(JOBS))) {
    const jobs = rows.filter((r) => r.kind === "command" && r.command === command);
    table[command] = {
      // Small requests go to the fast model; complex ones to Claude only.
      small: pair(jobs.filter(fast), 0.25, 0.75),
      standard: pair(jobs, 0.5, 0.9),
      complex: pair(jobs.filter((r) => !fast(r)), 0.5, 0.9),
    };
  }
  cache = { at: Date.now(), table };
  return table;
}

// Owners read these, so they're rounded to numbers a person would say.
const round = (n) => (n < 100 ? Math.max(10, Math.ceil(n / 10) * 10) : n < 1000 ? Math.ceil(n / 50) * 50 : Math.ceil(n / 100) * 100);
const fmt = (n) => round(n).toLocaleString("en");

/**
 * The estimate as text for the assistant. `steps` is the planned work ({ tool, count, task_size,
 * quality, shape }); `replies` how many of its own answers the work takes (each costs a little).
 */
export async function estimateCost({ steps, replies = 1 }, { userId = null, imageModel = null } = {}) {
  const table = await history();
  const lines = [];
  const free = [];
  let low = 0;
  let high = 0;
  for (const step of steps) {
    const count = Math.max(1, Math.min(200, Math.round(Number(step.count) || 1)));
    const times = count > 1 ? ` ×${count}` : "";
    if (FREE_TOOLS.has(step.tool) || (step.tool === "create_image" && !step.picture)) {
      free.push(`${step.tool}${times}`);
      continue;
    }
    let cost;
    let label = step.tool;
    if (step.tool === "create_image") {
      const quality = ["low", "medium", "high"].includes(step.quality) ? step.quality : "medium";
      const most = imageModel ? pictureCredits(imageModel, step.shape || "landscape", quality) : { low: 300, medium: 1000, high: 3000 }[quality];
      cost = [most * 0.8, most];
      label = `create_image (a ${quality} picture)`;
    } else if (JOBS[step.tool]) {
      const size = SIZES.includes(step.task_size) ? step.task_size : "complex";
      const job = JOBS[step.tool];
      cost = table[job]?.[size] ?? DEFAULTS[job][size];
      label = PER_PAGE.has(step.tool) ? `${step.tool} (per page)` : `${step.tool} (${size})`;
    } else {
      free.push(`${step.tool}${times} (not a change: no extra cost)`);
      continue;
    }
    low += cost[0] * count;
    high += cost[1] * count;
    lines.push(`- ${label}${times}: about ${fmt(cost[0] * count)}, up to ${fmt(cost[1] * count)}`);
  }
  const reply = table.reply ?? DEFAULTS.reply;
  const answers = Math.max(1, Math.min(20, Math.round(Number(replies) || 1)));
  low += reply[0] * answers;
  high += reply[1] * answers;
  lines.push(`- Your own answers (${answers}): about ${fmt(reply[0] * answers)}, up to ${fmt(reply[1] * answers)}`);

  const out = [
    "ESTIMATE in credits, from what the same kind of work has cost on Twinstack recently (the real cost depends on the page and the request):",
    ...lines,
    free.length ? `Free (no model needed, only your answer): ${free.join(", ")}.` : null,
    `TOTAL: about ${fmt(low)} credits, up to about ${fmt(high)}.`,
  ];
  if (userId) {
    const credits = await getCredits(userId).catch(() => null);
    const balance = Math.floor(credits?.balance ?? NaN);
    if (Number.isFinite(balance)) {
      out.push(
        `BALANCE: ${balance.toLocaleString("en")} credits. ${
          balance >= high ? "Enough even at the high end." : balance >= low ? "Enough for a typical run, maybe not the high end." : "Not enough: tell them they'd need to buy more credits first."
        }`,
      );
    }
  }
  out.push(
    "Tell the owner the total as a range in plain words (e.g. \"about 450 credits, at most about 2,000\"), without tool names. When a free way does what they asked, offer it first and say it's free.",
  );
  return out.filter(Boolean).join("\n");
}
