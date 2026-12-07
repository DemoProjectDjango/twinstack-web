import { randomUUID } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import express, { Router } from "express";
import {
  MAX_ATTACHMENT_BYTES,
  attachmentBlock,
  attachmentView,
  deleteAttachments,
  describeAttachment,
  ensureUploaded,
  readAttachment,
  readAttachmentMeta,
  saveAttachment,
} from "../assistant/attachments.js";
import { composeUserMessage, knowledgeSection } from "../assistant/prompt.js";
import { TOOLSET_VERSION, applyServerAction } from "../assistant/tools.js";
import { anthropicClient, runTurn } from "../assistant/turn.js";
import { DETAILS_FAILED, runDetailsTurn } from "../assistant/details-turn.js";
import { runQuickTurn } from "../assistant/quick-turn.js";
import { checkScope, scopeReplyResult } from "../scope-guard.js";
import {
  archiveConversations,
  createConversation,
  deleteConversation,
  findConversation,
  getAssistantModel,
  listConversations,
  noteSetupSignal,
  reopenConversation,
  updateConversation,
  getCredits,
} from "../db.js";
import { AI_BUSY, AiUnavailableError, OWN_KEY_REFUSED } from "../ai-errors.js";
import { ClaudeAccessError, beginClaudeActivity, beginSpend, claudeFilesKeyFor, claudeKeyFor } from "../credits.js";
import { fastModelForSite, fastModelKey } from "../fast-model.js";
import { imageModelForSite } from "../image-model.js";
import { getAccessToken } from "../github.js";
import { logWork, readDataFile, recentWorkLog } from "../site-files.js";
import { WorkspaceError, editorOfKey, getStatus, siteIdFor } from "../workspace.js";
import { handle, keyFor } from "./helpers.js";

// "Ask Claude": one continuing conversation per user and site. A message starts a turn that runs
// in the background (Claude may read several things and propose several changes); the browser
// polls the turn for progress, the way it polls jobs, because streaming responses don't survive
// the Next.js rewrite proxy. Proposed changes ("actions") wait for the owner: server-side ones are
// applied here, the others run the site's commands from the browser and report back.

// Messages about the site details (contact, social links, taglines, reviews, FAQ…) go to the cheaper
// model first wherever they're sent from (assistant/details-turn.js); it hands anything else to Claude.
const SITE_DETAILS_WORDS =
  /\b(e-?mail|phone|telephone|mobile|whats ?app|instagram|facebook|linkedin|youtube|tiktok|twitter|social (media|links?|pages?)|tagline|slogan|testimonials?|reviews?|faq|frequently asked|opening hours|business hours|address|booking link)\b/i;
// The Claude model for a site-details request the fast model couldn't do (DETAILS_FAILED), whatever
// the account's assistant model: filling in data doesn't need Opus or Fable.
const DETAILS_FALLBACK_MODEL = "claude-sonnet-5-5";
// How long Claude's 1-hour cache of a conversation counts as still there (a little under the hour).
const CACHE_FRESH_MS = 55 * 60 * 1000;

export const assistantRouter = Router({ mergeParams: true });

const MAX_MESSAGE_CHARS = 8000;
// The conversation document must stay well under MongoDB's 16 MB limit.
const MAX_HISTORY_CHARS = 6_000_000;
const MAX_SENT_ENTRIES = 300;
// The work log a conversation starts with (freshKnowledge): the newest entries, and the summary
// points of the newest of those.
const FIRST_LOG_ENTRIES = 20;
const DETAILED_LOG_ENTRIES = 8;
const MAX_NOTES_CHARS = 20_000;
const TURN_KEEP_MS = 30 * 60 * 1000;
const STATUSES = ["running", "ready", "applied", "skipped", "failed"];
// Claude takes 100 images a request; turn.js keeps a long conversation under that.
const MAX_ATTACHMENTS = 20;
// How much of a past conversation's first message titles it in the history list.
const TITLE_CHARS = 80;

// Turns in progress (and finished ones, briefly), by id. Lost on restart, like jobs.
const turns = new Map();
setInterval(() => {
  const cutoff = Date.now() - TURN_KEEP_MS;
  for (const [id, turn] of turns) if (turn.finishedAt && turn.finishedAt < cutoff) turns.delete(id);
}, 5 * 60 * 1000).unref();

const runningTurnFor = (conversationId) =>
  [...turns.values()].find((t) => t.conversationId === conversationId && t.status === "running") ?? null;

function turnView(turn) {
  return {
    id: turn.id,
    status: turn.status,
    parts: turn.live.parts,
    actions: turn.live.actions,
    error: turn.error,
  };
}

/** What the browser shows: the chat, the proposals and the running turn, never the raw history. */
function conversationView(conversation) {
  if (!conversation) return null;
  const running = runningTurnFor(conversation.id);
  return {
    id: conversation.id,
    display: conversation.display,
    actions: conversation.actions,
    usage: conversation.usage,
    runningTurn: running ? turnView(running) : null,
  };
}

async function siteOf(req) {
  const key = keyFor(req);
  let siteId;
  try {
    siteId = await siteIdFor(key);
  } catch {
    throw new WorkspaceError("Open the site first.", 409);
  }
  // Conversations are per browser, like its copy of the site (workspace.js), until it publishes.
  return { key, siteId, chat: { id: siteId, editor: editorOfKey(key) } };
}

/** Deletes the files of conversations that are gone (deleted, or pushed out of the history). */
async function removeFiles(req, ids) {
  if (!ids.length) return;
  const apiKey = await claudeFilesKeyFor(req.user.id);
  await deleteAttachments(apiKey ? anthropicClient(apiKey) : null, keyFor(req), ids);
}

/** A conversation in the history list. `continuable`: Claude can pick it up where it left off. */
function historyView(doc) {
  const first = doc.first?.[0];
  const text = first?.text?.replace(/\s+/g, " ").trim() ?? "";
  const files = (first?.attachments ?? []).map((a) => a.name).join(", ");
  const title = text || files || "A conversation";
  return {
    id: doc.id,
    title: title.length > TITLE_CHARS ? `${title.slice(0, TITLE_CHARS - 1).trimEnd()}…` : title,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    entries: doc.entries,
    current: !doc.archived,
    continuable: doc.toolset === TOOLSET_VERSION && !doc.filesDeleted,
  };
}

async function ownConversation(req, chat) {
  const conversation = await findConversation(req.user.id, chat);
  if (!conversation) throw new WorkspaceError("There's no conversation yet.", 404);
  return conversation;
}

/** The notes and work-log entries Claude hasn't been given yet in this conversation. */
async function freshKnowledge(key, conversation) {
  const first = conversation.messages.length === 0;
  const [notesFile, entries] = await Promise.all([
    readDataFile(key, "knowledge-notes").catch(() => ({ content: "" })),
    recentWorkLog(key).catch(() => []),
  ]);
  const notes = notesFile.content.replace(/<!--[\s\S]*?-->/g, "").trim().slice(0, MAX_NOTES_CHARS);
  const sent = new Set(conversation.knowledge?.sent ?? []);
  const newEntries = first ? entries : entries.filter((e) => !sent.has(e));
  const notesChanged = first || notes !== (conversation.knowledge?.notes ?? "");
  // The assistant plans; the page writer reads the whole log itself (the site's knowledge.js). So a
  // conversation starts with the newest entries only, the older of them without their summary
  // points: the full log can be 60 entries of up to six lines, all of it sent on every request.
  const shown = first ? newEntries.slice(-FIRST_LOG_ENTRIES).map((entry, i, all) => (i < all.length - DETAILED_LOG_ENTRIES ? entry.split("\n")[0] : entry)) : newEntries;
  return {
    section: knowledgeSection({ notes: notesChanged ? notes : "", entries: shown, first }),
    state: { notes, sent: [...sent, ...newEntries].slice(-MAX_SENT_ENTRIES) },
  };
}

/** What happened to earlier proposals since Claude last heard, oldest first. Marks them as told. */
function pendingOutcomes(conversation) {
  const lines = [];
  const reported = {};
  for (const action of Object.values(conversation.actions ?? {}).sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (action.reported) continue;
    const what = `${action.title} (${action.summary})`;
    if (["applied", "skipped", "failed"].includes(action.status)) {
      lines.push(`${what}: ${action.status}${action.result ? `. ${action.result}` : ""}`);
      reported[`actions.${action.id}.reported`] = true;
    } else {
      lines.push(`${what}: not applied yet (still waiting for the owner)`);
    }
  }
  return { lines, reported };
}

/**
 * Whether Claude's latest answer (before the owner's new message) asked the owner something: an
 * offer_choices question, or text ending in "?" (as the browser's AiActivity reads it).
 */
function askedOwner(display) {
  const entries = display ?? [];
  const latest = entries.findLast((e, i) => e.role === "assistant" && i < entries.length - 1);
  if (!latest) return false;
  if (latest.parts.some((p) => p.type === "choices" && p.kind === "question")) return true;
  const text = latest.parts.filter((p) => p.type === "text").map((p) => p.text).join("\n\n").trim();
  return text.endsWith("?");
}

/**
 * What the owner is told when an answer fails: never a provider's error, status, raw JSON or a
 * provider or model name. On the app's keys every provider-side failure (out of balance, key refused,
 * overloaded, unreachable) has already been handed to another provider (ai-failover.js), so it reads
 * as a short maintenance with the credits untouched (AI_BUSY). `ownKey`: the account's own API key
 * (credits.js: OWN_KEYS) ran it, so a refused key is theirs to fix.
 */
export function friendlyError(err, { ownKey = false } = {}) {
  if (err instanceof Anthropic.APIUserAbortError) return "Stopped.";
  if (err instanceof AiUnavailableError) return AI_BUSY;
  if (err instanceof WorkspaceError) return err.message;
  // The account's own limits (credits.js: LIMITS): too much at once, or today's credits used.
  if (err instanceof ClaudeAccessError) return err.message;
  if (ownKey) {
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) return OWN_KEY_REFUSED;
    if (err instanceof Anthropic.BadRequestError && /credit balance/i.test(err.message)) return "Your own API key in Settings has no balance left. Top it up, or remove the key to use your credits.";
    if (err instanceof Anthropic.RateLimitError) return "Your own API key in Settings is getting too many requests right now. Try again in a minute.";
  }
  if (err instanceof Anthropic.BadRequestError && !/credit balance/i.test(err.message)) {
    return "The AI couldn't process this conversation. If it keeps happening, start a new conversation.";
  }
  // Out of balance, a refused key, overloaded or unreachable: on the app's keys, a short maintenance.
  if (err instanceof Anthropic.APIError) return ownKey ? "The AI is busy right now. Please try again in a few minutes." : AI_BUSY;
  return "Something went wrong with the AI. Please try again.";
}

assistantRouter.get(
  "/",
  handle(async (req, res) => {
    const { chat } = await siteOf(req);
    res.json({ conversation: conversationView(await findConversation(req.user.id, chat)) });
  }),
);

/** Starts a new conversation: the current one is archived, and stays in the history. */
assistantRouter.post(
  "/new",
  handle(async (req, res) => {
    const { chat } = await siteOf(req);
    const current = await findConversation(req.user.id, chat);
    if (current && runningTurnFor(current.id)) throw new WorkspaceError("Wait for the AI to finish, or stop it first.", 409);
    await removeFiles(req, await archiveConversations(req.user.id, chat));
    res.json({ conversation: null });
  }),
);

/** The past conversations on this site, newest first (the current one included, marked). */
assistantRouter.get(
  "/history",
  handle(async (req, res) => {
    const { chat } = await siteOf(req);
    res.json({ conversations: (await listConversations(req.user.id, chat)).map(historyView) });
  }),
);

/** Opens a past conversation: it becomes the current one, and the current one goes to the history. */
assistantRouter.post(
  "/history/:id/open",
  handle(async (req, res) => {
    const { chat } = await siteOf(req);
    const current = await findConversation(req.user.id, chat);
    if (current && runningTurnFor(current.id)) throw new WorkspaceError("Wait for the AI to finish, or stop it first.", 409);
    const reopened = await reopenConversation(req.params.id, req.user.id, chat);
    if (!reopened) throw new WorkspaceError("That conversation isn't there any more.", 404);
    await removeFiles(req, reopened.removed);
    res.json({ conversation: conversationView(reopened.conversation) });
  }),
);

/** Deletes a past conversation and its attached files (never the current one). */
assistantRouter.delete(
  "/history/:id",
  handle(async (req, res) => {
    const { chat } = await siteOf(req);
    const files = await deleteConversation(req.params.id, req.user.id, chat);
    if (!files) throw new WorkspaceError("That conversation isn't there any more.", 404);
    await removeFiles(req, files);
    res.json({ ok: true });
  }),
);

/**
 * The owner's message (or `continue: true`, the automatic follow-up once proposals marked
 * continue_after were applied). Starts a turn and returns at once; poll /turns/:id.
 */
assistantRouter.post(
  "/messages",
  handle(async (req, res) => {
    const { key, siteId, chat } = await siteOf(req);
    const userId = req.user.id;
    const continuing = req.body?.continue === true;
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    const attachmentIds = Array.isArray(req.body?.attachments) ? [...new Set(req.body.attachments)] : [];
    if (!continuing && !text && !attachmentIds.length) throw new WorkspaceError("Write a message first.", 400);
    if (text.length > MAX_MESSAGE_CHARS) throw new WorkspaceError(`Keep messages under ${MAX_MESSAGE_CHARS} characters.`, 400);
    const context = req.body?.context && typeof req.body.context === "object" ? req.body.context : {};
    const screen = typeof context.screen === "string" ? context.screen.slice(0, 40) : "";
    const page = typeof context.page === "string" && /^content\/[\w./-]+\.md$/.test(context.page) ? context.page : null;
    // The panel's "Make changes automatically" switch (on unless the browser says otherwise).
    const autoApply = context.autoApply !== false;
    if (attachmentIds.length > MAX_ATTACHMENTS) throw new WorkspaceError(`Attach at most ${MAX_ATTACHMENTS} files to a message.`, 400);
    if (continuing && attachmentIds.length) throw new WorkspaceError("Attach files to your own messages.", 400);

    // Independent lookups, each a database round trip: at the same time, so the message shows sooner.
    const [keyResult, model, found] = await Promise.all([
      claudeKeyFor(userId).then((value) => ({ value }), (err) => ({ err })),
      getAssistantModel(userId),
      findConversation(userId, chat),
    ]);
    if (keyResult.err) {
      if (!(keyResult.err instanceof ClaudeAccessError)) throw keyResult.err;
      return res.status(keyResult.err.status).json({ error: keyResult.err.code, message: keyResult.err.message });
    }
    const claude = keyResult.value;

    let conversation = found;
    if (conversation && runningTurnFor(conversation.id)) throw new WorkspaceError("The AI is still answering. Wait for it, or stop it.", 409);
    // The owner's own messages in a new site's first week (the setup's build request among them), for the setup numbers.
    if (!continuing) noteSetupSignal(siteId, "messages");
    // A conversation is bound to the tools it started with: when they've changed (Claude learnt
    // something new), it carries on as a fresh one. So does a past one reopened from before past
    // conversations kept their files: its history points at files Claude no longer has.
    let notice = null;
    if (conversation && (conversation.toolset !== TOOLSET_VERSION || conversation.filesDeleted)) {
      notice =
        conversation.toolset !== TOOLSET_VERSION
          ? "The AI has been updated, so this is a fresh conversation. Your site keeps every change you applied."
          : "The files attached to that conversation are gone, so this is a fresh one. Your site keeps every change you applied.";
      await removeFiles(req, await archiveConversations(userId, chat));
      conversation = null;
    }
    conversation ??= await createConversation({ userId, site: chat, toolset: TOOLSET_VERSION });
    if (JSON.stringify(conversation.messages).length > MAX_HISTORY_CHARS) {
      throw new WorkspaceError("This conversation has got very long. Start a new conversation to carry on.", 409);
    }

    // Attached files go to Claude by reference (Files API): read once, never re-sent.
    const client = anthropicClient(claude.apiKey);
    const attachments = [];
    for (const id of attachmentIds) {
      const meta = await readAttachmentMeta(key, id);
      try {
        attachments.push(await ensureUploaded(client, key, meta));
      } catch (err) {
        if (!(err instanceof Anthropic.APIError)) throw err;
        throw new WorkspaceError(`${meta.name} couldn't be sent to the AI. ${friendlyError(err, { ownKey: !claude.charged })}`, 502);
      }
    }

    const knowledge = await freshKnowledge(key, conversation);
    const outcomes = pendingOutcomes(conversation);
    const composed = composeUserMessage({
      text,
      context: { screen, page, autoApply },
      knowledge: knowledge.section,
      outcomes: outcomes.lines,
      continuing,
      attachments: attachments.map(describeAttachment),
      // On credits, the balance, so the AI can warn before a big job and answer "can I afford it?".
      credits: claude.charged ? ((await getCredits(userId).catch(() => null))?.balance ?? null) : null,
    });
    const blocks = attachments.map(attachmentBlock).filter(Boolean);
    const userMessage = { role: "user", content: blocks.length ? [{ type: "text", text: composed }, ...blocks] : composed };
    const at = new Date().toISOString();
    const shown = continuing
      ? { id: randomUUID(), role: "notice", text: "Carrying on with the next step…", at }
      : { id: randomUUID(), role: "user", text, attachments: attachments.map(attachmentView), at };
    conversation = await updateConversation(conversation.id, userId, {
      $push: {
        messages: userMessage,
        display: { $each: [...(notice ? [{ id: randomUUID(), role: "notice", text: notice, at }] : []), shown] },
        ...(attachments.length && { attachments: { $each: attachments.map((a) => a.id) } }),
      },
      $set: { knowledge: knowledge.state, ...outcomes.reported },
    });

    const turn = {
      id: randomUUID(),
      conversationId: conversation.id,
      userId,
      status: "running",
      live: { parts: [], actions: [] },
      error: null,
      controller: new AbortController(),
      finishedAt: null,
    };
    turns.set(turn.id, turn);
    const endActivity = beginClaudeActivity(userId);

    (async () => {
      let result = null;
      // How the turn ended, shown only once its answer is saved: the browser reloads the conversation
      // as soon as the turn isn't running, and automatic changes look for this answer there.
      let ended = "done";
      // The Claude model this turn runs on, if Claude takes it: the account's, or Sonnet (below).
      let turnModel = model;
      const spending = () => beginSpend({ userId, siteId, runId: turn.id, kind: "assistant", charged: claude.charged });
      try {
        // Messages clearly not about the website get a short reply and no model turn (scope-guard.js:
        // lenient, free, and any error lets the message through).
        if (!continuing && text) {
          const scope = await checkScope({ text, recent: conversation.display.slice(0, -1), userId, siteId, signal: turn.controller.signal });
          if (!scope.allowed) result = scopeReplyResult(turn.live);
        }
        // A small change to one page needs no planning: it becomes the page edit straight away, with
        // no model request (assistant/quick-turn.js); null hands the turn on. Never for a reply to
        // Claude's own question: "a Demo button" answers it, it isn't an edit on its own.
        if (!result && !continuing && text && !attachments.length && !askedOwner(conversation.display)) {
          result = await runQuickTurn({ key, text, openPage: page, autoApply, live: turn.live }).catch((err) => {
            console.error("The quick page edit failed, so Claude takes the turn:", err.message);
            return null;
          });
          if (!result) turn.live = { parts: [], actions: [] };
        }
        // Site details asked for on their own screen are data to fill in: the app's cheaper model
        // (fast-model.js) does them (assistant/details-turn.js) when Claude runs on credits. null
        // hands the turn to Claude (not site details); DETAILS_FAILED hands it to Sonnet. The site may
        // choose its own fast model (fast-model.js).
        const fastModel = await fastModelForSite(siteId);
        if (!result && (screen === "details" || SITE_DETAILS_WORDS.test(text)) && !continuing && text && !attachments.length && claude.charged && fastModel) {
          result = await runDetailsTurn({
            key,
            text,
            model: fastModel,
            apiKey: fastModelKey(fastModel),
            live: turn.live,
            beginSpend: spending,
            signal: turn.controller.signal,
          }).catch((err) => {
            if (err instanceof Anthropic.APIUserAbortError) throw err;
            console.error("The site details model failed, so Claude takes the turn:", err.message);
            return DETAILS_FAILED;
          });
          if (result === DETAILS_FAILED) {
            result = null;
            turnModel = DETAILS_FALLBACK_MODEL;
          }
          if (!result) turn.live = { parts: [], actions: [] };
        }
        // Claude's cache lasts an hour and belongs to one model: past the hour, or on another model
        // than the last request's, the whole history is written to it again.
        const last = conversation.lastPrompt;
        const cacheWarm = Date.now() - Date.parse(last?.at ?? 0) < CACHE_FRESH_MS && (!last?.model || last.model === turnModel);
        result ??= await runTurn({
          client,
          key,
          model: turnModel,
          history: conversation.messages,
          live: turn.live,
          signal: turn.controller.signal,
          // Each request is capped to the balance, watched as it streams and charged as soon as it's
          // done, so the balance moves while Claude works and stops at the overdraft limit.
          beginSpend: spending,
          cachedTokens: cacheWarm ? (last?.tokens ?? 0) : 0,
          // Pictures are made with the site's image model, else the admin's.
          imageModel: await imageModelForSite(siteId),
          // read_analytics answers only the site's creator.
          userId,
        });
      } catch (err) {
        const stopped = turn.controller.signal.aborted;
        if (!stopped && !(err instanceof Anthropic.APIError) && !(err instanceof Anthropic.APIUserAbortError) && !(err instanceof AiUnavailableError)) {
          console.error("Assistant turn failed:", err);
        }
        ended = stopped ? "stopped" : "failed";
        // Stopping while a picture is being made aborts a plain fetch, not a Claude request.
        turn.error = stopped ? "Stopped." : friendlyError(err, { ownKey: !claude.charged });
        result = err.partial ?? null;
      }
      try {
        // What was said and proposed is kept even when the turn ended early.
        const entry = {
          id: turn.id,
          role: "assistant",
          parts: turn.live.parts,
          error: turn.error,
          at: new Date().toISOString(),
        };
        const actions = Object.fromEntries((result?.actions ?? []).map((a) => [`actions.${a.id}`, a]));
        const usage = result?.usage;
        await updateConversation(conversation.id, userId, {
          $push: { display: entry, ...(result?.appended.length && { messages: { $each: result.appended } }), ...(result?.madeFiles?.length && { attachments: { $each: result.madeFiles } }) },
          $set: { ...actions, ...(result?.lastPrompt && { lastPrompt: { tokens: result.lastPrompt, model: turnModel, at: new Date().toISOString() } }) },
          ...(usage && { $inc: Object.fromEntries(Object.entries(usage).map(([k, v]) => [`usage.${k}`, v])) }),
        });
      } catch (err) {
        console.error("Couldn't save the assistant turn:", err);
        ended = "failed";
        turn.error = "The AI's answer couldn't be saved.";
      } finally {
        turn.status = ended;
        turn.finishedAt = Date.now();
        endActivity();
      }
    })();

    res.status(202).json({ turn: turnView(turn), conversation: conversationView(conversation) });
  }),
);

assistantRouter.get(
  "/turns/:id",
  handle(async (req, res) => {
    const turn = turns.get(req.params.id);
    if (!turn || turn.userId !== req.user.id) throw new WorkspaceError("This answer has expired. Reload the conversation.", 404);
    res.json({ turn: turnView(turn) });
  }),
);

assistantRouter.post(
  "/turns/:id/stop",
  handle(async (req, res) => {
    const turn = turns.get(req.params.id);
    if (!turn || turn.userId !== req.user.id) throw new WorkspaceError("This answer has expired.", 404);
    turn.controller.abort();
    res.json({ turn: turnView(turn) });
  }),
);

// The work log gets an entry for each change the owner keeps, so later Claude requests know about
// it. Page edits are logged when their preview is kept (applyProposal) and the search writer logs
// its own; publishing isn't a change to the site.
const LOGGED_FILE = {
  delete_page: (a) => a.input.file,
  update_site_plan: () => "scripts/site-tree.md",
  update_menu_and_footer: () => "content/data/navigation.json",
  update_site_details: (a) => a.meta.file ?? "content/data",
  update_logo_settings: () => "site.config.json",
  update_stylesheet: (a) => a.input.file,
  schedule_page: () => "scripts/scaffold-schedule.md",
  create_page: (a, file) => (a.input.brief ? null : file),
  create_missing_pages: () => "scripts/site-tree.md",
  update_page_search_settings: (a) => a.input.file,
  add_file_to_site: (a, file) => file,
  write_file: (a) => a.input.file,
  edit_file: (a) => a.input.file,
  append_blocks_from_attachment: () => "content",
  remove_file: (a) => a.input.file,
  move_file: (a) => a.input.to,
  create_pdf: (a, file) => file,
  set_page_hidden: (a) => a.input.file,
  update_site_scripts: () => "content/data/scripts.json",
  create_image: (a, file) => file,
};

async function logApplied(key, action, file) {
  const target = LOGGED_FILE[action.tool]?.(action, file);
  if (!target) return;
  await logWork(key, { command: `assistant:${action.tool.replace(/_/g, "-")}`, file: target, instruction: action.summary, summary: [] });
}

/** Applies a server-side proposal. */
assistantRouter.post(
  "/actions/:id/apply",
  handle(async (req, res) => {
    const { key, siteId, chat } = await siteOf(req);
    const conversation = await ownConversation(req, chat);
    const action = conversation.actions?.[req.params.id];
    if (!action) throw new WorkspaceError("That change isn't in this conversation.", 404);
    if (action.runs !== "server") throw new WorkspaceError("This change runs from the editor.", 400);
    if (action.status === "applied") throw new WorkspaceError("That change was already applied.", 409);

    let result;
    let data = null;
    let status = "applied";
    try {
      const accessToken = action.tool === "publish_changes" ? await getAccessToken(req, res) : null;
      const applied = await applyServerAction(key, action, { accessToken, user: req.user.github });
      ({ result, data = null } = typeof applied === "string" ? { result: applied } : applied);
      await logApplied(key, action, data?.path);
    } catch (err) {
      if (!(err instanceof WorkspaceError)) throw err;
      status = "failed";
      result = err.message;
    }
    const updated = await updateConversation(conversation.id, req.user.id, {
      $set: {
        [`actions.${action.id}.status`]: status,
        [`actions.${action.id}.result`]: result,
        [`actions.${action.id}.data`]: data,
        [`actions.${action.id}.reported`]: false,
      },
    });
    res.json({ action: updated.actions[action.id], status: await getStatus(key) });
  }),
);

/**
 * A proposal's progress from the browser: "running" while its commands run, "ready" when a page
 * preview is waiting to be kept, then "applied", "skipped" or "failed" with a short result.
 * Skipping works for every proposal.
 */
assistantRouter.post(
  "/actions/:id/status",
  handle(async (req, res) => {
    const { key, siteId, chat } = await siteOf(req);
    const conversation = await ownConversation(req, chat);
    const action = conversation.actions?.[req.params.id];
    if (!action) throw new WorkspaceError("That change isn't in this conversation.", 404);
    const { status, result, file } = req.body ?? {};
    if (!STATUSES.includes(status)) throw new WorkspaceError("Unknown status.", 400);
    if (status !== "skipped" && action.runs !== "client") throw new WorkspaceError("This change is applied on the server.", 400);
    if (["applied", "skipped"].includes(action.status)) throw new WorkspaceError("That change is already finished.", 409);
    const note = typeof result === "string" ? result.slice(0, 1000) : null;
    if (status === "applied") await logApplied(key, action, typeof file === "string" ? file : null);
    // The page a create_page made, kept on the action, so trying again writes that page instead of
    // making a second one.
    const made = typeof file === "string" && /^content\/[\w./-]+\.md$/.test(file) && !file.split("/").includes("..") ? file : null;
    const updated = await updateConversation(conversation.id, req.user.id, {
      $set: {
        [`actions.${action.id}.status`]: status,
        [`actions.${action.id}.result`]: note,
        [`actions.${action.id}.reported`]: false,
        ...(made && { [`actions.${action.id}.data`]: { ...(action.data ?? {}), file: made } }),
      },
    });
    res.json({ action: updated.actions[action.id] });
  }),
);

/* ------------------------------------------------------------ attachments */

// A file attached to the next message: { name, data } with the bytes in base64. This route parses
// its own JSON body (index.js skips the global 100 KB parser for it). Uploaded to Claude straight
// away, so sending is quick.
assistantRouter.post(
  "/attachments",
  express.json({ limit: `${Math.ceil((MAX_ATTACHMENT_BYTES * 4) / 3 / 1024 / 1024) + 2}mb` }),
  handle(async (req, res) => {
    const { key } = await siteOf(req);
    let claude;
    try {
      claude = await claudeKeyFor(req.user.id);
    } catch (err) {
      if (!(err instanceof ClaudeAccessError)) throw err;
      return res.status(err.status).json({ error: err.code, message: err.message });
    }
    const { meta, publicMeta } = await saveAttachment(key, req.body ?? {});
    // If this fails it's tried again when the message is sent.
    await ensureUploaded(anthropicClient(claude.apiKey), key, meta).catch((err) => console.error(`Couldn't upload ${meta.id} to Claude:`, err.message));
    res.status(201).json({ attachment: publicMeta });
  }),
);

/** An attachment's bytes: images to show in the chat, anything else as a download. */
assistantRouter.get(
  "/attachments/:id",
  handle(async (req, res) => {
    const { key } = await siteOf(req);
    const { meta, file } = await readAttachment(key, req.params.id);
    const inline = meta.kind === "image";
    res.set({
      // Never run or render anything from an attachment as part of this app.
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, max-age=3600",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(meta.name)}`,
    });
    // The file is kept inside .git, which sendFile refuses unless told.
    res.type(inline ? meta.mime : "application/octet-stream").sendFile(file, { dotfiles: "allow" });
  }),
);
