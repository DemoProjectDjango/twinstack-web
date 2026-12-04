import { randomUUID } from "node:crypto";
import { anthropicClient } from "./assistant/turn.js";
import { anthropicUserId, beginClaudeActivity, beginSpend, claudeKeyFor } from "./credits.js";
import { WorkspaceError } from "./workspace.js";

// One text of a page translated on its own: the Languages screen's per-text "Translate" button.
// A small, cheap request (Haiku), charged on credits as "translate-text".
const MODEL = "claude-haiku-4-5";
const TIMEOUT_MS = 30_000;
const MAX_CHARS = 4000;

const SYSTEM = `You translate one piece of text from a website into the language asked for.
Reply with the translation only: no quotes, notes or explanations.
Keep exactly as they are: HTML tags and their attributes, {{ … }} template parts, web addresses, email addresses, phone numbers, brand and product names, and Markdown markers (**, [label](url), #).
Keep the same tone, the same line breaks, and leading or trailing spaces. If the text needs no translation (a name, a number), return it unchanged.`;

/** Translates `text` into the language `code` (`label` its name), for the owner `userId`; resolves to the translation. */
export async function translateText({ userId, siteId, code, label, text, kind }) {
  if (typeof text !== "string" || !text.trim()) throw new WorkspaceError("There's no text to translate.", 400);
  if (text.length > MAX_CHARS) throw new WorkspaceError("That text is too long to translate on its own. Use “Translate this page with the AI”.", 400);
  const claude = await claudeKeyFor(userId);
  const spend = await beginSpend({ userId, siteId, runId: randomUUID(), kind: "translate-text", charged: claude.charged });
  if (!spend) throw new WorkspaceError("You have no AI credits left.", 402);
  const params = {
    model: MODEL,
    max_tokens: Math.min(8000, 400 + text.length * 2),
    metadata: { user_id: anthropicUserId(userId) },
    system: SYSTEM,
    messages: [
      {
        role: "user",
        content: `Translate into ${label ? `${label} (${code})` : code}.${kind ? ` It is the page's ${kind}.` : ""}\n\n<text>\n${text}\n</text>`,
      },
    ],
  };
  params.max_tokens = spend.maxTokens(params.max_tokens, params);
  if (!params.max_tokens) {
    await spend.finish();
    throw new WorkspaceError("You have no AI credits left.", 402);
  }
  const endActivity = beginClaudeActivity(userId);
  let message = null;
  try {
    message = await anthropicClient(claude.apiKey).messages.create(params, { timeout: TIMEOUT_MS });
  } catch {
    throw new WorkspaceError("The AI couldn't translate this text right now. Try again in a moment.", 502);
  } finally {
    endActivity();
    await spend.finish(message ? { model: message.model, usage: message.usage } : {});
  }
  if (message.stop_reason !== "end_turn") throw new WorkspaceError("The AI's translation was cut off. Try again.", 502);
  let out = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  out = out.replace(/^\s*<text>\n?/, "").replace(/\n?<\/text>\s*$/, "");
  // Keep the original's surrounding spaces, which the reply tends to drop.
  const lead = text.match(/^\s*/)[0];
  const trail = text.match(/\s*$/)[0];
  out = `${lead}${out.trim()}${trail}`;
  if (!out.trim()) throw new WorkspaceError("The AI gave back an empty translation. Try again.", 502);
  return out;
}
