import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import dns from "node:dns/promises";
import { MongoClient, ObjectId } from "mongodb";
import { DEFAULT_ASSISTANT_MODEL, DEFAULT_MODEL, isClaudeModel, USER_MODEL_CHOICE } from "./claude-models.js";
import { PROVIDERS, providerOf } from "./ai-providers.js";
import { usageRunView, usageSummary } from "./usage-history.js";
import { config } from "./config.js";

// MongoDB holds everything that outlives a browser session:
//   users       one document per account (_id = ObjectId): email, password
//               hash, sign-in history, the connected GitHub account (profile +
//               encrypted token) and the encrypted Anthropic API key
//   siteCopies  one document per repo duplicated from the site template
//               (_id = GitHub repo id, which survives renames)
//   workLog     one document per line of a site's Claude work log
//               (siteId = GitHub repo id)
//   workLogForgotten  lines the user removed from a site's work log
//   assistantConversations  the "Ask Claude" chats: one active conversation per
//               user and site (siteId = GitHub repo id), with the exact Claude
//               message history, what the chat shows and the proposed changes;
//               the newest KEPT_CONVERSATIONS archived ones stay as past chats
//   claudeUsage one document per Claude request made for a user (tokens in and
//               out, and the credits it cost), the account's usage history
//   creditPurchases  one document per purchase of Claude credits: the buyer as they
//               were then, the amounts, and what Stripe said about the payment
//               (card, fee, refunds); admins list them all on /admin/purchases
//   appSettings one document per app-wide setting an admin changes (_id = the
//               setting's name), e.g. "fastModel": which cheaper model runs
//   analyticsEvents  one document per page view or outside-link click on a
//               published site (siteId = GitHub repo id), kept for a year
//   analyticsSalts   the day's random salt for counting visitors (_id = the
//               UTC date), deleted after two days so visitors can't be traced
//   agentSessions    one document per anonymous visitor session on a published
//               site with the site agent on (_id = <siteId>:<session id>): the
//               pages seen, the suggestions made and their outcomes, questions
//               asked; deleted AGENT_RETENTION_DAYS after the last activity
//   agentVisitors    one document per returning visitor who said yes to being
//               remembered (_id = <siteId>:<visitor id from their device>):
//               what earlier visits showed, and `ref` (a hash of the id, what
//               the owner's History knows them by); deleted REMEMBER_DAYS after
//               their last visit. When the owner forgets one, the record keeps
//               only `forgotten: true` (so the id isn't remembered again) until
//               it expires; turning the feature off deletes them all
//   providerErrors   one document per refusal from Anthropic, OpenAI or
//               DeepSeek on the app's keys (out of balance, rate limited, key
//               refused…), kept 30 days (provider-health.js)
//   providerCosts    one document per provider and UTC day: the provider's own
//               cost report next to what the app recorded (_id = provider:day)
//   pendingSignups   one document per sign-up waiting for its emailed code
//               (_id = the email), deleted an hour after it was first made
//   passwordResets   the same for password resets
//   freeCreditGrants one document per GitHub account that brought an account its
//               free credits (_id = GitHub user id)
//   freeGrantCounters free credits given per day, in all and per network address
//               (_id = all:<day> or ip:<hash>:<day>), deleted after 2 days
//
// users.sessionVersion (0 when missing) is in every session cookie; raising it signs
// out every other browser (bumpSessionVersion).
//
// An account's Claude credits are users.credits ({ balance, granted, purchased,
// used }), changed only in single atomic updates ($inc, or a pipeline that stops a
// refund at zero) so concurrent requests can't lose an update. purchaseIds there
// lists the recent paid purchases already credited. users.stripeCustomers holds
// the account's Stripe customer ids ({ live, test }). New accounts start with no
// credits and credits.freePending: the FREE_CREDITS come when GitHub is connected
// (grantGithubCredits), once per account and once per GitHub account, which
// freeCreditGrants records (_id = GitHub user id) so unlinking can't reuse it, and
// at most FREE_GRANT_LIMITS a day (freeGrantCounters). Past them the credits are
// held (credits.freeHeld) and given when there's room again (retryHeldFreeCredits).
//
// Account ids leave this module as 24-character hex strings.

let client;
let db;

// A mongodb+srv:// URI needs an SRV lookup, which Node does with its own resolver
// (c-ares), not the OS one. On some Windows machines c-ares can't read the system
// DNS settings and falls back to 127.0.0.1, so the lookup is refused while
// nslookup works. Only then, switch Node's DNS to public resolvers.
const FALLBACK_DNS = ["1.1.1.1", "8.8.8.8"];

async function ensureSrvResolvable(uri) {
  const match = /^mongodb\+srv:\/\/(?:[^@/]*@)?([^/?,]+)/.exec(uri);
  if (!match) return;
  const name = `_mongodb._tcp.${match[1]}`;
  try {
    await dns.resolveSrv(name);
    return;
  } catch (err) {
    const fallback = new dns.Resolver();
    fallback.setServers(FALLBACK_DNS);
    try {
      await fallback.resolveSrv(name);
    } catch {
      return; // Not a resolver problem; let the driver report it.
    }
    console.warn(`DNS: SRV lookup failed on ${dns.getServers().join(", ")} (${err.code}); using ${FALLBACK_DNS.join(", ")}`);
    dns.setServers(FALLBACK_DNS);
  }
}

export async function connectDb() {
  await ensureSrvResolvable(config.mongo.uri);
  client = new MongoClient(config.mongo.uri, { serverSelectionTimeoutMS: 10_000 });
  await client.connect();
  db = client.db(config.mongo.dbName);
  await Promise.all([
    // Partial: documents without the field don't count as duplicates of each other.
    users().createIndex({ email: 1 }, { unique: true, partialFilterExpression: { email: { $type: "string" } } }),
    users().createIndex({ "github.id": 1 }, { unique: true, partialFilterExpression: { "github.id": { $type: "number" } } }),
    siteCopies().createIndex({ userId: 1 }),
    siteSetups().createIndex({ savedAt: -1 }),
    kitUses().createIndex({ kitId: 1, usedAt: -1 }),
    workLog().createIndex({ siteId: 1, createdAt: -1 }),
    workLogForgotten().createIndex({ siteId: 1, line: 1 }, { unique: true }),
    conversations().createIndex({ userId: 1, siteId: 1, archived: 1, updatedAt: -1 }),
    claudeUsage().createIndex({ userId: 1, createdAt: -1 }),
    scopeBlocks().createIndex({ userId: 1, createdAt: -1 }),
    // Kept 180 days: enough to spot someone using the assistant as a general chatbot.
    scopeBlocks().createIndex({ createdAt: 1 }, { expireAfterSeconds: 180 * 24 * 60 * 60 }),
    freeGrantCounters().createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    creditPurchases().createIndex({ userId: 1, createdAt: -1 }),
    creditPurchases().createIndex({ createdAt: -1 }),
    creditPurchases().createIndex({ stripeSessionId: 1 }, { unique: true, partialFilterExpression: { stripeSessionId: { $type: "string" } } }),
    creditPurchases().createIndex({ paymentIntentId: 1 }, { partialFilterExpression: { paymentIntentId: { $type: "string" } } }),
    siteCopies().createIndex({ "analytics.key": 1 }, { unique: true, partialFilterExpression: { "analytics.key": { $type: "string" } } }),
    analyticsEvents().createIndex({ siteId: 1, at: -1 }),
    analyticsEvents().createIndex({ at: 1 }, { expireAfterSeconds: ANALYTICS_RETENTION_DAYS * 24 * 60 * 60 }),
    analyticsSalts().createIndex({ createdAt: 1 }, { expireAfterSeconds: 2 * 24 * 60 * 60 }),
    siteCopies().createIndex({ "agent.key": 1 }, { unique: true, partialFilterExpression: { "agent.key": { $type: "string" } } }),
    agentSessions().createIndex({ siteId: 1, startedAt: -1 }),
    agentSessions().createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
    agentVisitors().createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
    agentVisitors().createIndex({ siteId: 1, ref: 1 }),
    claudeUsage().createIndex({ siteId: 1, kind: 1, createdAt: -1 }, { partialFilterExpression: { kind: "site-agent" } }),
    providerErrors().createIndex({ at: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 }),
    claudeUsage().createIndex({ charged: 1, createdAt: -1 }),
    pendingSignups().createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
    passwordResets().createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
  // Conversations archived before past ones were kept had their attached files deleted.
  await conversations().updateMany(
    { archived: true, filesKept: { $exists: false }, filesDeleted: { $exists: false }, "attachments.0": { $exists: true } },
    { $set: { filesDeleted: true } },
  );
  // Accounts from before credits get the free allowance once.
  await users().updateMany({ credits: { $exists: false } }, { $set: { credits: startingCredits() } });
  // GitHub accounts connected before free credits waited for GitHub already had theirs.
  const linked = await users()
    .find({ "github.id": { $type: "number" }, "credits.freePending": { $ne: true } }, { projection: { "github.id": 1 } })
    .toArray();
  if (linked.length) {
    await freeCreditGrants().bulkWrite(
      linked.map((u) => ({
        updateOne: {
          filter: { _id: u.github.id },
          update: { $setOnInsert: { userId: u._id.toHexString(), grantedAt: null } },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  }
  // Accounts that made a site before access requests existed keep their access.
  const owners = (await siteCopies().distinct("userId")).map(objectId).filter(Boolean);
  if (owners.length) {
    await users().updateMany(
      { _id: { $in: owners }, access: { $exists: false } },
      { $set: { access: { status: "approved", decidedAt: new Date(), decidedBy: "had a site already" } } },
    );
  }
}

export async function closeDb() {
  await client?.close();
}

const users = () => db.collection("users");
const siteCopies = () => db.collection("siteCopies");
const siteSetups = () => db.collection("siteSetups");
const kitUses = () => db.collection("kitUses");
const workLog = () => db.collection("workLog");
const workLogForgotten = () => db.collection("workLogForgotten");
const conversations = () => db.collection("assistantConversations");
const claudeUsage = () => db.collection("claudeUsage");
const creditPurchases = () => db.collection("creditPurchases");
const appSettings = () => db.collection("appSettings");
const analyticsEvents = () => db.collection("analyticsEvents");
const analyticsSalts = () => db.collection("analyticsSalts");
const agentSessions = () => db.collection("agentSessions");
const agentVisitors = () => db.collection("agentVisitors");
const pendingSignups = () => db.collection("pendingSignups");
const passwordResets = () => db.collection("passwordResets");
const freeCreditGrants = () => db.collection("freeCreditGrants");
const freeGrantCounters = () => db.collection("freeGrantCounters");
const scopeBlocks = () => db.collection("scopeBlocks");

/** How long a site's visits are kept (the TTL index on analyticsEvents.at). */
export const ANALYTICS_RETENTION_DAYS = 365;

function objectId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

/* ---------------------------------------------------------------- secrets */

// AES-256-GCM under DATA_ENCRYPTION_KEY. The associated data names the field
// and the account, so a ciphertext copied elsewhere fails to decrypt.

function encrypt(plaintext, aad) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", config.dataKey, iv);
  cipher.setAAD(Buffer.from(aad));
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return { ciphertext: ciphertext.toString("base64"), iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64") };
}

function decrypt({ ciphertext, iv, tag }, aad) {
  const decipher = createDecipheriv("aes-256-gcm", config.dataKey, Buffer.from(iv, "base64"));
  decipher.setAAD(Buffer.from(aad));
  decipher.setAuthTag(Buffer.from(tag, "base64"));
  return Buffer.concat([decipher.update(Buffer.from(ciphertext, "base64")), decipher.final()]).toString("utf8");
}

function tryDecrypt(secret, aad, label) {
  if (!secret) return null;
  try {
    return decrypt(secret, aad);
  } catch {
    // Wrong DATA_ENCRYPTION_KEY or a tampered document: treat as absent.
    console.error(`Stored ${label} could not be decrypted.`);
    return null;
  }
}

/* --------------------------------------------------------------- accounts */

export class DuplicateEmailError extends Error {}

export const isAdminEmail = (email) => typeof email === "string" && config.adminEmails.includes(email.toLowerCase());

/**
 * Whether the account may create sites from the template: "none" (never asked), "pending",
 * "approved" or "denied". Admins are always approved.
 */
function accessOf(doc) {
  if (isAdminEmail(doc.email)) return { status: "approved", requestedAt: null };
  return { status: doc.access?.status ?? "none", requestedAt: doc.access?.requestedAt ?? null };
}

/** What the rest of the app (and the browser, via /api/me) sees of an account. */
export function publicUser(doc) {
  return {
    id: doc._id.toHexString(),
    email: doc.email,
    name: doc.name,
    admin: isAdminEmail(doc.email),
    access: accessOf(doc),
    github: doc.github
      ? {
          id: doc.github.id,
          login: doc.github.login,
          name: doc.github.name,
          email: doc.github.email,
          avatarUrl: doc.github.avatarUrl,
          profileUrl: doc.github.profileUrl,
        }
      : null,
  };
}

export async function createUser({ email, name, passwordHash }) {
  const now = new Date();
  const doc = {
    email,
    name,
    passwordHash,
    emailVerifiedAt: now,
    createdAt: now,
    lastLoginAt: now,
    loginCount: 1,
    credits: { balance: 0, granted: 0, purchased: 0, used: 0, freePending: true },
  };
  try {
    const { insertedId } = await users().insertOne(doc);
    return { ...doc, _id: insertedId };
  } catch (err) {
    if (err?.code === 11000) throw new DuplicateEmailError("An account with that email already exists.");
    throw err;
  }
}

export function findUserByEmail(email) {
  return users().findOne({ email });
}

/**
 * Saves a new password. Signing in with a reset code proves the address, so an account
 * from before sign-up codes gets emailVerifiedAt here too.
 */
export async function setPassword(id, passwordHash) {
  const now = new Date();
  await users().updateOne({ _id: objectId(id) }, [
    { $set: { passwordHash, passwordChangedAt: now, emailVerifiedAt: { $ifNull: ["$emailVerifiedAt", now] } } },
  ]);
}

/**
 * Ends every session but the caller's: session cookies carry the account's sessionVersion
 * (session.js), so raising it makes all of them stale. Returns the new version, for the
 * caller's own cookie.
 */
export async function bumpSessionVersion(id) {
  const doc = await users().findOneAndUpdate(
    { _id: objectId(id) },
    { $inc: { sessionVersion: 1 } },
    { returnDocument: "after", projection: { sessionVersion: 1 } },
  );
  return doc?.sessionVersion ?? 0;
}

/* ------------------------------------------------------ emailed-code records */

// Requests waiting for their emailed code (email-codes.js), one per address (_id =
// the email), in pendingSignups (a sign-up, which becomes an account only when its
// code is entered) or passwordResets. Each new request replaces the record's code,
// token and other fields; `sends` counts the codes emailed since it was first made.

/** How long a record is kept (the TTL index on expireAt), which also bounds `sends`. */
export const CODE_RECORD_MS = 60 * 60 * 1000;

const codeRecords = (kind) => (kind === "reset" ? passwordResets() : pendingSignups());

export async function saveCodeRecord(kind, email, fields) {
  const now = new Date();
  await codeRecords(kind).updateOne(
    { _id: email },
    {
      $set: { ...fields, attempts: 0, sentAt: now },
      $inc: { sends: 1 },
      $setOnInsert: { createdAt: now, expireAt: new Date(now.getTime() + CODE_RECORD_MS) },
    },
    { upsert: true },
  );
}

export function findCodeRecord(kind, email) {
  return codeRecords(kind).findOne({ _id: email });
}

/** Counts a wrong code against this request (matched by its token, so a newer request isn't touched). */
export async function recordWrongCode(kind, email, tokenHash) {
  await codeRecords(kind).updateOne({ _id: email, tokenHash }, { $inc: { attempts: 1 } });
}

export async function deleteCodeRecord(kind, email) {
  await codeRecords(kind).deleteOne({ _id: email });
}

/** The account whose connected GitHub login is this one (any case), or null. */
export function findUserByGithubLogin(login) {
  return users().findOne({ "github.login": login }, { collation: { locale: "en", strength: 2 } });
}

export async function findUserById(id) {
  const _id = objectId(id);
  return _id ? users().findOne({ _id }) : null;
}

export async function recordLogin(id) {
  await users().updateOne({ _id: objectId(id) }, { $set: { lastLoginAt: new Date() }, $inc: { loginCount: 1 } });
}

/* ----------------------------------------------------------------- access */

// Creating sites needs the owner's approval (users.access): the account asks once, an admin
// approves or denies it on /admin/access.

const ACCESS_STATUSES = ["approved", "denied"];

/** Marks the account's request as pending. Returns false when it's already pending, approved or denied. */
export async function requestAccess(id, message) {
  const { modifiedCount } = await users().updateOne(
    { _id: objectId(id), "access.status": { $nin: ["pending", ...ACCESS_STATUSES] } },
    { $set: { access: { status: "pending", requestedAt: new Date(), message } } },
  );
  return modifiedCount === 1;
}

/** Every account that asked for access or was given it, pending first, then newest first. */
export async function listAccessRequests() {
  const docs = await users()
    .find(
      { access: { $exists: true } },
      { projection: { email: 1, name: 1, createdAt: 1, "github.login": 1, access: 1 } },
    )
    .toArray();
  const order = { pending: 0, approved: 1, denied: 2 };
  const time = (doc) => (doc.access.requestedAt ?? doc.access.decidedAt ?? doc.createdAt ?? new Date(0)).getTime();
  return docs
    .sort((a, b) => (order[a.access.status] ?? 3) - (order[b.access.status] ?? 3) || time(b) - time(a))
    .map((doc) => ({
      id: doc._id.toHexString(),
      email: doc.email,
      name: doc.name,
      githubLogin: doc.github?.login ?? null,
      status: doc.access.status,
      message: doc.access.message ?? "",
      requestedAt: doc.access.requestedAt ?? null,
      decidedAt: doc.access.decidedAt ?? null,
    }));
}

/** Approves or denies an account. Returns its document, or null when there's no such account. */
export async function setAccessStatus(id, status, decidedBy) {
  if (!ACCESS_STATUSES.includes(status)) throw new Error(`Unknown access status: ${status}`);
  const _id = objectId(id);
  if (!_id) return null;
  return users().findOneAndUpdate(
    { _id },
    { $set: { "access.status": status, "access.decidedAt": new Date(), "access.decidedBy": decidedBy } },
    { returnDocument: "after" },
  );
}

/* ----------------------------------------------------------------- github */

export class GithubInUseError extends Error {}

/** Links a GitHub account (profile + token) to this account. One GitHub account per app account. */
export async function linkGithub(id, profile, token) {
  const _id = objectId(id);
  const other = await users().findOne({ "github.id": profile.id, _id: { $ne: _id } }, { projection: { _id: 1 } });
  if (other) throw new GithubInUseError("That GitHub account is already connected to another account.");
  await users().updateOne(
    { _id },
    {
      $set: {
        github: { ...profile, connectedAt: new Date(), token: encrypt(JSON.stringify(token), `githubToken:${id}`) },
      },
    },
  );
}

export async function saveGithubToken(id, token) {
  await users().updateOne({ _id: objectId(id) }, { $set: { "github.token": encrypt(JSON.stringify(token), `githubToken:${id}`) } });
}

export async function unlinkGithub(id) {
  // Held free credits wait for a connected GitHub account again.
  await users().updateOne({ _id: objectId(id) }, { $unset: { github: "", "credits.freeHeld": "" } });
}

/**
 * Admin removal of an account's GitHub connection. Unlike the user unlinking it themselves, this
 * frees the GitHub account's one-time free-credit grant and makes the account wait for it again,
 * so whoever connects GitHub next gets the free credits. Returns the account's document as it was,
 * or null when there's no such account.
 */
export async function removeGithubAccess(id) {
  const _id = objectId(id);
  if (!_id) return null;
  const account = await users().findOneAndUpdate(
    { _id },
    { $unset: { github: "", "credits.freeHeld": "" }, $set: { "credits.freePending": true } },
    { returnDocument: "before" },
  );
  if (account?.github?.id != null) await freeCreditGrants().deleteMany({ _id: account.github.id });
  return account;
}

/** `{ accessToken, refreshToken, expiresAt, scopes }` for an account document, or null. */
export function githubTokenOf(doc) {
  const id = doc._id.toHexString();
  const json = tryDecrypt(doc.github?.token, `githubToken:${id}`, `GitHub token for account ${id}`);
  return json ? JSON.parse(json) : null;
}

/* ---------------------------------------------------------- anthropic key */

export function keyHint(key) {
  return `${key.slice(0, 7)}…${key.slice(-4)}`;
}

export async function setAnthropicKey(id, key) {
  await users().updateOne(
    { _id: objectId(id) },
    { $set: { anthropicKey: { ...encrypt(key, `anthropicKey:${id}`), hint: keyHint(key), updatedAt: new Date() } } },
  );
}

export async function clearAnthropicKey(id) {
  await users().updateOne({ _id: objectId(id) }, { $unset: { anthropicKey: "" } });
}

/** The masked key for display, or null. Never decrypts. */
export async function getAnthropicKeyHint(id) {
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { "anthropicKey.hint": 1 } });
  return doc?.anthropicKey?.hint ?? null;
}

/** The plaintext key for handing to a Claude command, or null. */
export async function getAnthropicKey(id) {
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { anthropicKey: 1 } });
  return tryDecrypt(doc?.anthropicKey, `anthropicKey:${id}`, `Anthropic key for account ${id}`);
}

/* ------------------------------------------------------------ claude model */

export async function setClaudeModel(id, model) {
  await users().updateOne({ _id: objectId(id) }, { $set: { claudeModel: model } });
}

/** The account's chosen Claude model, or the default when it hasn't chosen one (or chose one no longer offered). */
export async function getClaudeModel(id) {
  if (!USER_MODEL_CHOICE) return DEFAULT_MODEL;
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { claudeModel: 1 } });
  return isClaudeModel(doc?.claudeModel) ? doc.claudeModel : DEFAULT_MODEL;
}

export async function setAssistantModel(id, model) {
  await users().updateOne({ _id: objectId(id) }, { $set: { assistantModel: model } });
}

/** The model the "Ask Claude" assistant answers with: the account's choice, or DEFAULT_ASSISTANT_MODEL. */
export async function getAssistantModel(id) {
  if (!USER_MODEL_CHOICE) return DEFAULT_ASSISTANT_MODEL;
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { assistantModel: 1 } });
  return isClaudeModel(doc?.assistantModel) ? doc.assistantModel : DEFAULT_ASSISTANT_MODEL;
}

/* ------------------------------------------------------------ site copies */

/** `displayName` is what the owner called the site when creating it (null when unknown). */
export async function recordSiteCopy({ userId, repo, source, displayName = null }) {
  await siteCopies().updateOne(
    { _id: repo.id },
    { $set: { fullName: repo.fullName, userId, source, ...(displayName ? { displayName } : {}) }, $setOnInsert: { createdAt: new Date() } },
    { upsert: true },
  );
}

/** The name the site was given when it was created, or null (older sites, or sites known only by name). */
export async function getSiteDisplayName(siteId) {
  if (typeof siteId !== "number") return null;
  const doc = await siteCopies().findOne({ _id: siteId }, { projection: { displayName: 1 } });
  return typeof doc?.displayName === "string" ? doc.displayName : null;
}

/* ------------------------------------------------------------ site setups */

// A new site's setup (site-setup.js), one document per site keyed by its repo id: the site type and
// its skill's version, how the type was picked (`by`), the brief, the answers (`custom` when the
// owner typed their own rather than picking a button) and skipped questions. Then what happened in
// the site's first week (`signals`: Ask Claude messages, Claude commands, discarded changes) and its
// first publish. The admin's Site setup screen and the monthly skill review read these. A deleted
// site keeps its document without the owner's own words (forgetSiteSetup).

export const SETUP_FIRST_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const SETUP_SIGNALS = ["messages", "commands", "discards"];

/** Records (or replaces, when setup runs again) the site's setup; its signals start again. */
export async function saveSiteSetup(siteId, setup) {
  if (typeof siteId !== "number") return;
  await siteSetups().replaceOne(
    { _id: siteId },
    { ...setup, savedAt: new Date(), signals: Object.fromEntries(SETUP_SIGNALS.map((s) => [s, 0])) },
    { upsert: true },
  );
}

// Template uses (kits.js): one record per site that started from a template, `{ _id: siteId, kitId,
// userId, usedAt }`, kept when the site is deleted so the counts never go down. Running the setup
// again with another template moves the site to that one.

/** Records that the site started from the template `kitId`. Never throws. */
export async function recordKitUse(siteId, kitId) {
  if (typeof siteId !== "number" || typeof kitId !== "string") return;
  try {
    const copy = await siteCopies().findOne({ _id: siteId }, { projection: { userId: 1 } });
    await kitUses().updateOne(
      { _id: siteId },
      { $set: { kitId, userId: copy?.userId ?? null, usedAt: new Date() } },
      { upsert: true },
    );
  } catch (err) {
    console.error(`Couldn't record site ${siteId} starting from the ${kitId} template:`, err.message);
  }
}

/** How many sites started from each template, all time: `{ [kitId]: count }`. */
export async function countKitUses() {
  const rows = await kitUses().aggregate([{ $group: { _id: "$kitId", count: { $sum: 1 } } }]).toArray();
  return Object.fromEntries(rows.map((r) => [r._id, r.count]));
}

/** The latest template uses, newest first, with the site's repo and the owner's email for the admin. */
export async function listKitUses(limit = 50) {
  const docs = await kitUses().find().sort({ usedAt: -1 }).limit(limit).toArray();
  const copies = await siteCopies().find({ _id: { $in: docs.map((d) => d._id) } }, { projection: { fullName: 1, displayName: 1 } }).toArray();
  const owners = await users().find({ _id: { $in: docs.map((d) => objectId(d.userId)).filter(Boolean) } }, { projection: { email: 1 } }).toArray();
  return docs.map((d) => {
    const copy = copies.find((c) => c._id === d._id);
    return {
      siteId: d._id,
      kitId: d.kitId,
      site: copy?.displayName ?? copy?.fullName ?? null,
      owner: owners.find((u) => String(u._id) === String(d.userId))?.email ?? null,
      usedAt: d.usedAt,
    };
  });
}

/** Counts one `signal` for the site, only during its first week after setup. Never throws. */
export function noteSetupSignal(siteId, signal) {
  if (typeof siteId !== "number" || !SETUP_SIGNALS.includes(signal)) return;
  siteSetups()
    .updateOne({ _id: siteId, savedAt: { $gte: new Date(Date.now() - SETUP_FIRST_WEEK_MS) } }, { $inc: { [`signals.${signal}`]: 1 } })
    .catch((err) => console.error(`Couldn't count the setup signal ${signal} for site ${siteId}:`, err.message));
}

/** Notes the site's first publish after setup. Never throws. */
export function noteSetupPublished(siteId) {
  if (typeof siteId !== "number") return;
  siteSetups()
    .updateOne({ _id: siteId, publishedAt: { $exists: false } }, { $set: { publishedAt: new Date() } })
    .catch((err) => console.error(`Couldn't note the first publish of site ${siteId}:`, err.message));
}

/** Every setup since `since`, newest first, for the admin's numbers. */
export async function listSiteSetups(since) {
  return siteSetups().find({ savedAt: { $gte: since } }).sort({ savedAt: -1 }).toArray();
}

/** A deleted site's setup without the owner's own words: the brief and any answer they typed. */
async function forgetSiteSetup(siteId) {
  const doc = await siteSetups().findOne({ _id: siteId }, { projection: { answers: 1 } });
  if (!doc) return;
  const answers = (doc.answers ?? []).map((a) => (a.custom ? { ...a, answer: null } : a));
  await siteSetups().updateOne({ _id: siteId }, { $set: { answers, deletedAt: new Date() }, $unset: { brief: "" } });
}

// A site's own choice of AI model, shared by everyone who manages it: `fastModel` (fast-model.js)
// and `imageModel` (image-model.js), each `{ model, updatedAt, updatedBy }` on its siteCopies record.
// `siteId` is the GitHub repo id (siteIdFor); sites recorded by name only have no choices.
const SITE_MODEL_FIELDS = ["fastModel", "imageModel"];

/** The site's model choices: `{ fastModel, imageModel }`, each a model id, "off" or null (follow the admin's). */
export async function getSiteModels(siteId) {
  const none = { fastModel: null, imageModel: null };
  if (typeof siteId !== "number") return none;
  const doc = await siteCopies().findOne({ _id: siteId }, { projection: { fastModel: 1, imageModel: 1 } });
  return Object.fromEntries(SITE_MODEL_FIELDS.map((field) => [field, typeof doc?.[field]?.model === "string" ? doc[field].model : null]));
}

/**
 * Requests, credits and tokens per model since `since`, on the app's keys (charged), for the admin's
 * AI models page: what each model did, and what that work would cost on another.
 */
export async function usageByModel(since) {
  const rows = await claudeUsage()
    .aggregate([
      { $match: { charged: true, createdAt: { $gte: since } } },
      {
        $group: {
          _id: "$model",
          requests: { $sum: 1 },
          credits: { $sum: { $ifNull: ["$credits", 0] } },
          ...Object.fromEntries(TOKEN_FIELDS.map((f) => [f, { $sum: { $ifNull: [`$${f}`, 0] } }])),
        },
      },
    ])
    .toArray();
  return rows.map(({ _id, ...totals }) => ({ model: _id, ...totals }));
}

/** How many sites chose their own fast model and image model rather than the admin's. */
export async function siteModelOverrides() {
  const [fast, image] = await Promise.all(
    SITE_MODEL_FIELDS.map((field) => siteCopies().countDocuments({ [`${field}.model`]: { $type: "string" } })),
  );
  return { fast, image };
}

/** Saves one of the site's model choices (null goes back to the admin's). False when the site isn't a recorded copy. */
export async function setSiteModel(siteId, field, model, userId) {
  if (typeof siteId !== "number" || !SITE_MODEL_FIELDS.includes(field)) return false;
  const update = model ? { $set: { [field]: { model, updatedAt: new Date(), updatedBy: userId } } } : { $unset: { [field]: "" } };
  const result = await siteCopies().updateOne({ _id: siteId }, update);
  return result.matchedCount > 0;
}

/** Which of these GitHub repo ids were created as copies of the template. */
export async function findSiteCopyIds(repoIds) {
  const docs = await siteCopies()
    .find({ _id: { $in: repoIds } }, { projection: { _id: 1 } })
    .toArray();
  return new Set(docs.map((doc) => doc._id));
}

/** The recorded copies among `repoIds`, as repo id → the account id that created it. */
export async function findSiteCopyCreators(repoIds) {
  const docs = await siteCopies()
    .find({ _id: { $in: repoIds } }, { projection: { userId: 1 } })
    .toArray();
  return new Map(docs.map((doc) => [doc._id, doc.userId]));
}

/** A copy's record (`_id`, `fullName`, `userId`) by repo id, or by the name it was created with (any case). */
export async function findSiteCopy({ id, fullName }) {
  const projection = { fullName: 1, userId: 1 };
  if (typeof id === "number") return siteCopies().findOne({ _id: id }, { projection });
  return siteCopies().findOne({ fullName }, { projection, collation: { locale: "en", strength: 2 } });
}

/**
 * Forgets a deleted site: its record (and with it its model choices and analytics settings), work
 * log, "Ask Claude" chats and counted visits. claudeUsage stays: it's the account's billing history.
 * Its setup stays without the owner's own words (forgetSiteSetup), for the setup numbers.
 */
export async function deleteSiteRecords(siteId) {
  await Promise.all([
    workLog().deleteMany({ siteId }),
    workLogForgotten().deleteMany({ siteId }),
    conversations().deleteMany({ siteId }),
    analyticsEvents().deleteMany({ siteId }),
    agentSessions().deleteMany({ siteId }),
    agentVisitors().deleteMany({ siteId }),
    forgetSiteSetup(siteId),
  ]);
  await siteCopies().deleteOne({ _id: siteId });
}

/* --------------------------------------------------------------- work log */

// Each site's Claude work log (the lines its scripts write to
// knowledge/work-log.md), kept here as well so the next Claude run sees a
// change as soon as it's made, not once its pull request has merged.
// siteId is the GitHub repo id, shared by everyone who manages the site.
//
// Lines the user removes from the memory are recorded in workLogForgotten, so
// a copy still in some branch's committed log can't bring them back.

/** Saves new log lines, oldest first. A line written again is no longer forgotten. */
export async function addWorkLogLines(siteId, lines) {
  if (!lines.length) return;
  const now = Date.now();
  // Distinct timestamps keep lines written in one go in their order.
  await workLog().insertMany(lines.map((line, i) => ({ siteId, line, createdAt: new Date(now + i) })));
  await workLogForgotten().deleteMany({ siteId, line: { $in: lines } });
}

/** Removes these lines from the memory: stored copies are deleted, and committed copies are ignored from now on. */
export async function forgetWorkLogLines(siteId, lines) {
  if (!lines.length) return;
  await workLog().deleteMany({ siteId, line: { $in: lines } });
  await Promise.all(
    lines.map((line) => workLogForgotten().updateOne({ siteId, line }, { $set: { siteId, line, forgottenAt: new Date() } }, { upsert: true })),
  );
}

/** Removes every stored line of the site (the caller forgets the committed ones it can see). */
export async function clearWorkLog(siteId) {
  await workLog().deleteMany({ siteId });
}

/** Rewrites a line in place: it keeps its position, and the old wording is forgotten. */
export async function replaceWorkLogLine(siteId, line, replacement) {
  await workLog().updateMany({ siteId, line }, { $set: { line: replacement } });
  await workLogForgotten().updateOne({ siteId, line }, { $set: { siteId, line, forgottenAt: new Date() } }, { upsert: true });
  await workLogForgotten().deleteMany({ siteId, line: { $in: [replacement] } });
}

/** Rewrites a stored line in place without forgetting the old wording (an entry that grows, logOwnerEdit). */
export async function updateWorkLogLine(siteId, line, replacement) {
  await workLog().updateMany({ siteId, line }, { $set: { line: replacement } });
}

/** The lines removed from this site's memory. */
export async function forgottenWorkLogLines(siteId) {
  const docs = await workLogForgotten().find({ siteId }, { projection: { line: 1 } }).toArray();
  return new Set(docs.map((doc) => doc.line));
}

/** The newest `limit` lines, oldest first. */
export async function recentWorkLogLines(siteId, limit) {
  const docs = await workLog()
    .find({ siteId }, { projection: { line: 1 } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
  return docs.map((doc) => doc.line).reverse();
}

/* ------------------------------------------------------- the assistant */

// One active conversation per user and site; starting a new one archives the old, which stays as a
// past conversation (with its files) until it's deleted or KEPT_CONVERSATIONS newer ones push it out.
// `messages` is the exact history sent to Claude and is only ever appended to (thinking blocks are
// bound to it). Updates are targeted ($push / $set on one action) so a turn finishing and a change
// being applied at the same moment can't overwrite each other.

export const KEPT_CONVERSATIONS = 30;

function conversationView(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: _id.toHexString(), ...rest };
}

/**
 * Which conversations a request may see: the account's on the site, in this browser. `site` is
 * `{ id, editor }` (routes/assistant.js's `chat`) or a bare site id (no browser). `editor: null`
 * also matches conversations from before they were per browser, which have no `editor` field.
 */
function chatScope(userId, site) {
  const { id, editor } = site !== null && typeof site === "object" ? site : { id: site, editor: null };
  return { userId, siteId: id, editor: editor ?? null };
}

/** The account's conversations on the site from before they were per browser become this browser's. */
export async function claimLegacyConversations(userId, siteId, editor) {
  if (!editor) return;
  await conversations().updateMany({ userId, siteId, editor: null }, { $set: { editor } });
}

export async function findConversation(userId, site) {
  const doc = await conversations().findOne({ ...chatScope(userId, site), archived: false }, { sort: { updatedAt: -1 } });
  return conversationView(doc);
}

export async function createConversation({ userId, site, toolset }) {
  const { siteId, editor } = chatScope(userId, site);
  const now = new Date();
  const doc = {
    userId,
    siteId,
    // The browser it belongs to (workspace.js's editor id); null for an account's from before.
    editor,
    // The assistant's tool list it was started with (a conversation stays bound to it).
    toolset,
    archived: false,
    createdAt: now,
    updatedAt: now,
    messages: [],
    display: [],
    actions: {},
    // Ids of the files attached to it, removed with it.
    attachments: [],
    knowledge: { notes: "", sent: [] },
    usage: { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
  };
  const { insertedId } = await conversations().insertOne(doc);
  return conversationView({ _id: insertedId, ...doc });
}

/** Applies a MongoDB update to the user's conversation; returns the updated conversation, or null. */
export async function updateConversation(id, userId, update) {
  const _id = objectId(id);
  if (!_id) return null;
  const doc = await conversations().findOneAndUpdate(
    { _id, userId },
    { ...update, $set: { ...(update.$set ?? {}), updatedAt: new Date() } },
    { returnDocument: "after" },
  );
  return conversationView(doc);
}

/**
 * Archives the user's active conversation on the site and removes the archived ones past
 * KEPT_CONVERSATIONS. Returns the removed ones' attachment ids, for the caller to delete.
 */
export async function archiveConversations(userId, site) {
  const scope = chatScope(userId, site);
  await conversations().updateMany({ ...scope, archived: false }, { $set: { archived: true, archivedAt: new Date(), filesKept: true } });
  const old = await conversations()
    .find({ ...scope, archived: true }, { sort: { updatedAt: -1 }, skip: KEPT_CONVERSATIONS, projection: { attachments: 1 } })
    .toArray();
  if (!old.length) return [];
  await conversations().deleteMany({ _id: { $in: old.map((c) => c._id) } });
  return old.flatMap((c) => c.attachments ?? []);
}

/**
 * The user's conversations on the site, newest first, as the history list shows them: the first
 * few chat entries (for a title) and how many there are, never the history itself.
 */
export async function listConversations(userId, site) {
  const docs = await conversations()
    .aggregate([
      { $match: chatScope(userId, site) },
      { $sort: { updatedAt: -1 } },
      { $limit: KEPT_CONVERSATIONS + 1 },
      {
        $project: {
          archived: 1,
          createdAt: 1,
          updatedAt: 1,
          filesDeleted: 1,
          toolset: 1,
          first: { $slice: [{ $filter: { input: "$display", cond: { $eq: ["$$this.role", "user"] } } }, 1] },
          entries: { $size: { $filter: { input: "$display", cond: { $ne: ["$$this.role", "notice"] } } } },
        },
      },
    ])
    .toArray();
  return docs.map(conversationView);
}

/**
 * Makes one of the user's archived conversations on the site the active one again (archiving the
 * active one). Returns it, plus the attachment ids of any conversation pushed out, or null.
 */
export async function reopenConversation(id, userId, site) {
  const scope = chatScope(userId, site);
  const _id = objectId(id);
  if (!_id) return null;
  // Made the newest first, so making room for the active one can't push it out.
  const { matchedCount } = await conversations().updateOne({ _id, ...scope }, { $set: { updatedAt: new Date() } });
  if (!matchedCount) return null;
  const removed = await archiveConversations(userId, site);
  const doc = await conversations().findOneAndUpdate(
    { _id, ...scope },
    { $set: { archived: false, updatedAt: new Date() }, $unset: { archivedAt: "" } },
    { returnDocument: "after" },
  );
  return doc && { conversation: conversationView(doc), removed };
}

/** Deletes one of the user's archived conversations on the site. Returns its attachment ids, or null. */
export async function deleteConversation(id, userId, site) {
  const _id = objectId(id);
  if (!_id) return null;
  const doc = await conversations().findOneAndDelete({ _id, ...chatScope(userId, site), archived: true }, { projection: { attachments: 1 } });
  return doc ? (doc.attachments ?? []) : null;
}

/* ---------------------------------------------------------------- credits */

/** Every account gets this many credits free once it connects GitHub (credits.js prices them). */
export const FREE_CREDITS = 10_000;

// What accounts from before credits were given.
function startingCredits() {
  return { balance: FREE_CREDITS, granted: FREE_CREDITS, purchased: 0, used: 0 };
}

/**
 * `{ balance, granted, purchased, used, freePending }` for the account: `freePending` while the
 * free credits wait for GitHub to be connected.
 */
/**
 * The account's own Claude limits (`users.limits`: `running`, `perMinute`, `dailyCredits`), set by
 * an admin for an account that needs more or less than the defaults (credits.js: LIMITS). Missing
 * fields use the defaults.
 */
export async function getUserLimits(id) {
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { limits: 1 } });
  return doc?.limits ?? {};
}

/** Credits charged to the account since `since` (a Date), from its usage records. */
export async function chargedCreditsSince(userId, since) {
  const [row] = await claudeUsage()
    .aggregate([
      { $match: { userId, charged: true, createdAt: { $gte: since } } },
      { $group: { _id: null, credits: { $sum: "$credits" } } },
    ])
    .toArray();
  return row?.credits ?? 0;
}

export async function getCredits(id) {
  const doc = await users().findOne({ _id: objectId(id) }, { projection: { credits: 1 } });
  const { purchaseIds: _ids, chargeIds: _charges, freePending, freeHeld, ...credits } = doc?.credits ?? {};
  // Held (today's free-credit limits were reached): GitHub is connected, so nothing is asked of the
  // owner; the credits come by themselves.
  const held = freePending === true && freeHeld != null;
  return { ...startingCredits(), ...credits, freePending: freePending === true && !held, freeHeld: held };
}

/* ------------------------------------------------------------ free credits */

// Every account gets FREE_CREDITS once, for connecting a GitHub account no other account has used.
// Making an email address and a GitHub account costs little, so free credits are also limited per
// day: at most `perAddress` to accounts connecting from one network address (a hash of it is all
// that's kept), and `perDay` in all, so a script making accounts by the hundred can't empty the
// app's AI budget. No minimum GitHub account age: the business owners this is for often make their
// GitHub account to sign up. Past a limit the credits aren't lost, only held (credits.freeHeld) and
// given once there's room (retryHeldFreeCredits, from GET /api/credits).
const envCount = (name, fallback) => {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value >= 0 ? value : fallback;
};
export const FREE_GRANT_LIMITS = {
  perAddress: envCount("FREE_CREDITS_PER_ADDRESS_PER_DAY", 3),
  perDay: envCount("FREE_CREDITS_GRANTS_PER_DAY", 500),
};
// How often a held account tries again.
const HELD_RETRY_MS = 10 * 60_000;

const utcDay = (date = new Date()) => date.toISOString().slice(0, 10);
/** A network address as kept with the counters: a keyed hash, never the address itself. */
const addressHash = (ip) => createHash("sha256").update(config.dataKey).update(`free-credits:${ip}`).digest("hex").slice(0, 32);

/**
 * Takes one place on the counter `_id` while it's under `limit`, atomically: two requests can never
 * both take the last one. True when taken.
 */
async function takeGrantPlace(_id, limit) {
  if (limit <= 0) return false;
  const expiresAt = new Date(Date.now() + 2 * 24 * 60 * 60_000);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      // Upserting a counter at its limit tries to insert a second one with the same _id: 11000.
      await freeGrantCounters().updateOne({ _id, count: { $lt: limit } }, { $inc: { count: 1 }, $setOnInsert: { expiresAt } }, { upsert: true });
      return true;
    } catch (err) {
      if (err?.code !== 11000) throw err;
      // Full, or two first requests of the day raced to make it: look again.
      const doc = await freeGrantCounters().findOne({ _id });
      if (doc && doc.count >= limit) return false;
    }
  }
  return false;
}

const giveGrantPlaceBack = (_id) => freeGrantCounters().updateOne({ _id, count: { $gt: 0 } }, { $inc: { count: -1 } });

/**
 * Gives the account its free credits for connecting this GitHub account, from network address `ip`.
 * Returns "granted"; "used" when the GitHub account already got them for another Twinstack account
 * (the account keeps waiting, so a different GitHub account can still bring them); "held" when
 * today's limits are reached (they come later by themselves); or null when the account isn't
 * waiting for any.
 */
export async function grantGithubCredits(id, githubId, { ip = null } = {}) {
  const _id = objectId(id);
  const waiting = await users().findOne({ _id, "credits.freePending": true }, { projection: { _id: 1 } });
  if (!waiting) return null;
  if (await freeCreditGrants().findOne({ _id: githubId }, { projection: { _id: 1 } })) return "used";

  const day = utcDay();
  const places = [];
  const release = () => Promise.all(places.map(giveGrantPlaceBack)).catch((err) => console.error("Couldn't give back a free-credit place:", err.message));
  const take = async (counter, limit) => {
    const taken = await takeGrantPlace(counter, limit);
    if (taken) places.push(counter);
    return taken;
  };
  const room = (ip ? await take(`ip:${addressHash(ip)}:${day}`, FREE_GRANT_LIMITS.perAddress) : true) && (await take(`all:${day}`, FREE_GRANT_LIMITS.perDay));
  if (!room) {
    await release();
    await users().updateOne({ _id, "credits.freePending": true }, { $set: { "credits.freeHeld": { at: new Date() } } });
    return "held";
  }

  try {
    await freeCreditGrants().insertOne({ _id: githubId, userId: id, grantedAt: new Date() });
  } catch (err) {
    await release();
    if (err?.code === 11000) return "used";
    throw err;
  }
  const { modifiedCount } = await users().updateOne(
    { _id, "credits.freePending": true },
    { $inc: { "credits.balance": FREE_CREDITS, "credits.granted": FREE_CREDITS }, $unset: { "credits.freePending": "", "credits.freeHeld": "" } },
  );
  if (modifiedCount === 1) return "granted";
  // Granted meanwhile by another request: give the GitHub account and the places back.
  await freeCreditGrants().deleteOne({ _id: githubId, userId: id });
  await release();
  return null;
}

/**
 * For an account whose free credits were held (grantGithubCredits: "held") and that still has its
 * GitHub account connected: tries again, at most every HELD_RETRY_MS. Never throws.
 */
export async function retryHeldFreeCredits(id, ip) {
  try {
    const _id = objectId(id);
    const due = new Date(Date.now() - HELD_RETRY_MS);
    // Claims this try, so two requests at once don't both try.
    const account = await users().findOneAndUpdate(
      { _id, "credits.freePending": true, "credits.freeHeld.at": { $lte: due }, "github.id": { $type: "number" } },
      { $set: { "credits.freeHeld.at": new Date() } },
      { projection: { "github.id": 1 } },
    );
    if (!account) return null;
    return await grantGithubCredits(id, account.github.id, { ip });
  } catch (err) {
    console.error("Couldn't retry held free credits:", err.message);
    return null;
  }
}

/** A message the scope guard (scope-guard.js) turned away as not about the website. */
export async function recordScopeBlock({ userId, siteId = null, where, text, reason }) {
  await scopeBlocks().insertOne({ userId, siteId, where, text: String(text).slice(0, 2000), reason: String(reason ?? "").slice(0, 300), createdAt: new Date() });
}

/**
 * One Claude request made for a user: its tokens, and the credits it cost when `charged` (Claude ran
 * on the app's key). Charging may take the balance below zero: a request is only refused before it
 * starts. `usage` is the API's usage object.
 */
export async function recordClaudeUsage({ userId, siteId = null, runId = null, kind, command = null, target = null, model, usage, credits = 0, charged = false }) {
  // Each write is tried again on its own, so a passing database error doesn't leave a request
  // unpaid. Both are safe to repeat (there's no replica set, so no retryable writes): the charge
  // carries an id kept in `credits.chargeIds` (the last 200, never sent to the browser), and the
  // record its own _id, so a write that went through but wasn't acknowledged isn't made twice.
  const _id = new ObjectId();
  if (charged && credits > 0) {
    const chargeId = _id.toHexString();
    await withRetries(() =>
      users().updateOne(
        { _id: objectId(userId), "credits.chargeIds": { $ne: chargeId } },
        { $inc: { "credits.balance": -credits, "credits.used": credits }, $push: { "credits.chargeIds": { $each: [chargeId], $slice: -200 } } },
      ),
    );
  }
  await withRetries(() => claudeUsage().insertOne({
    _id,
    userId,
    siteId,
    runId,
    kind,
    command,
    // What the work was for (usageTarget in usage-history.js): a page, every page..., or null.
    target,
    model,
    inputTokens: usage.input_tokens ?? 0,
    outputTokens: usage.output_tokens ?? 0,
    cacheReadTokens: usage.cache_read_input_tokens ?? 0,
    cacheWriteTokens: usage.cache_creation_input_tokens ?? 0,
    webSearches: usage.server_tool_use?.web_search_requests ?? 0,
    credits,
    charged,
    createdAt: new Date(),
  }).catch((err) => {
    // Written by an earlier try whose answer was lost.
    if (err?.code !== 11000) throw err;
  }));
}

/** `write()`, tried up to 3 more times (1, 3 and 9 s apart) when it throws. */
async function withRetries(write) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await write();
    } catch (err) {
      if (attempt >= 3) throw err;
      await new Promise((resolve) => setTimeout(resolve, 1000 * 3 ** attempt));
    }
  }
}

// A purchase's status: "pending" (sent to Stripe Checkout), then "paid", "failed" or "expired";
// once paid, Stripe may refund it ("refunded", "part-refunded") or the bank may reverse it
// ("disputed"). Demo purchases (development only) are "paid" at once and nothing is charged.

// How many recent purchase ids an account keeps (users.credits.purchaseIds), so a purchase whose
// crediting was interrupted is never credited twice when it's tried again.
const RECENT_PURCHASES = 100;

/** What the browser sees of a purchase. */
function purchaseView({ _id, credits, priceCents, currency, provider, status, createdAt, paidAt, receiptUrl, refundedCredits }) {
  return { id: _id.toHexString(), credits, priceCents, currency, provider, status, createdAt, paidAt, receiptUrl, refundedCredits };
}

/**
 * A new purchase: a demo one is paid and credited at once, a Stripe one waits for its payment.
 * `buyer` ({ email, name }) is kept as it was then, for the admin's list, should the account change.
 * `livemode` is false for demo purchases and Stripe test keys.
 */
export async function createPurchase({ userId, buyer, credits, priceCents, currency, provider, livemode = false }) {
  const now = new Date();
  const demo = provider === "demo";
  const doc = {
    userId,
    buyer: { email: buyer.email ?? null, name: buyer.name ?? null },
    credits,
    priceCents,
    currency,
    provider,
    livemode,
    status: demo ? "paid" : "pending",
    createdAt: now,
    ...(demo && { paidAt: now }),
  };
  // insertOne adds _id to the document it's given.
  await creditPurchases().insertOne(doc);
  if (demo) await users().updateOne({ _id: objectId(userId) }, { $inc: { "credits.balance": credits, "credits.purchased": credits } });
  return purchaseView(doc);
}

export async function setPurchaseCheckout(id, stripeSessionId) {
  await creditPurchases().updateOne({ _id: objectId(id) }, { $set: { stripeSessionId } });
}

/** The purchase made with that Checkout Session: `userId`'s only, when given. */
export async function findPurchaseBySession(stripeSessionId, userId = null) {
  const doc = await creditPurchases().findOne({ stripeSessionId, ...(userId && { userId }) });
  return doc && { ...purchaseView(doc), userId: doc.userId };
}

/**
 * Stripe says the purchase is paid: marks it so (once) and adds its credits to the account (once,
 * however often this runs, so a repeated webhook or a retry after a crash is harmless). `payment` is
 * what Stripe says about it: paymentIntentId, customerId, amountPaidCents, feeCents, receiptUrl and
 * card ({ brand, last4, country }).
 */
export async function payPurchase(id, payment) {
  const _id = objectId(id);
  await creditPurchases().updateOne(
    { _id, status: "pending" },
    { $set: { status: "paid", paidAt: new Date(), credited: false, refundedCredits: 0, ...payment } },
  );
  const purchase = await creditPurchases().findOne({ _id, credited: false });
  if (!purchase) return;
  await users().updateOne(
    { _id: objectId(purchase.userId), "credits.purchaseIds": { $ne: _id } },
    {
      $inc: { "credits.balance": purchase.credits, "credits.purchased": purchase.credits },
      $push: { "credits.purchaseIds": { $each: [_id], $slice: -RECENT_PURCHASES } },
    },
  );
  await creditPurchases().updateOne({ _id }, { $set: { credited: true } });
}

/** Stripe's fee for a paid purchase, once Stripe reports it (only when it isn't known yet). */
export async function setPurchaseFee(paymentIntentId, feeCents) {
  if (typeof paymentIntentId !== "string" || !paymentIntentId || typeof feeCents !== "number") return;
  await creditPurchases().updateOne({ paymentIntentId, feeCents: { $not: { $type: "number" } } }, { $set: { feeCents } });
}

/** A pending purchase that will never be paid: "failed" or "expired". */
export async function endPurchase(id, status) {
  await creditPurchases().updateOne({ _id: objectId(id), status: "pending" }, { $set: { status, endedAt: new Date() } });
}

/**
 * Takes back the credits of a refunded or disputed payment: `share` of them (0-1, what's been
 * refunded so far), less what was already taken back. The balance stops at zero: credits already
 * used aren't owed. `amounts` records the money involved (`refundedCents` so far, or `disputedCents`).
 */
export async function takeBackPurchase(paymentIntentId, { share, status, amounts = {} }) {
  const purchase = await creditPurchases().findOne({ paymentIntentId, credited: true });
  if (!purchase) return;
  const before = purchase.refundedCredits ?? 0;
  const target = Math.min(purchase.credits, Math.round(purchase.credits * share));
  const take = target - before;
  // Nothing more to take (a repeated event, or a dispute after a full refund): left as it is.
  if (take <= 0) return;
  // Matched on the amount read above, so two events at once can't both take the same credits.
  const { modifiedCount } = await creditPurchases().updateOne(
    { _id: purchase._id, refundedCredits: before },
    { $set: { status, refundedCredits: target, ...amounts, updatedAt: new Date() } },
  );
  if (!modifiedCount) return;
  await users().updateOne({ _id: objectId(purchase.userId) }, [
    {
      $set: {
        "credits.balance": { $max: [0, { $subtract: ["$credits.balance", take] }] },
        "credits.purchased": { $subtract: ["$credits.purchased", take] },
      },
    },
  ]);
}

/** The account's Stripe customer in that mode ("live" or "test", whose customers are separate). */
export async function getStripeCustomerId(userId, mode) {
  const doc = await users().findOne({ _id: objectId(userId) }, { projection: { stripeCustomers: 1 } });
  return doc?.stripeCustomers?.[mode] ?? null;
}

export async function setStripeCustomerId(userId, mode, customerId) {
  await users().updateOne({ _id: objectId(userId) }, { $set: { [`stripeCustomers.${mode}`]: customerId } });
}

const historyPage = (collection, userId, { before, limit }) =>
  collection
    .find({ userId, ...(before && { createdAt: { $lt: before } }) })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();

const TOKEN_FIELDS = ["inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "webSearches"];

/**
 * The aggregation behind listClaudeUsage: the account's requests grouped by run (`runId`: one job,
 * assistant answer or site update; a request recorded before runs were is a run of its own), each
 * run dated by its latest request, newest first, `limit` runs from before `before` (a Date).
 */
export function usageRunsPipeline(userId, { before = null, limit }) {
  return [
    { $match: { userId } },
    { $sort: { createdAt: 1, _id: 1 } },
    {
      $group: {
        _id: { $ifNull: ["$runId", { $toString: "$_id" }] },
        createdAt: { $max: "$createdAt" },
        startedAt: { $min: "$createdAt" },
        kind: { $first: "$kind" },
        command: { $first: "$command" },
        // What the run worked on (a page, every page...); records from before it was kept have none.
        target: { $max: "$target" },
        requests: { $push: { model: "$model", siteId: "$siteId", credits: "$credits", charged: "$charged", ...Object.fromEntries(TOKEN_FIELDS.map((f) => [f, `$${f}`])) } },
      },
    },
    ...(before ? [{ $match: { createdAt: { $lt: before } } }] : []),
    { $sort: { createdAt: -1, _id: -1 } },
    { $limit: limit },
  ];
}

/**
 * The account's usage, a run per entry, newest first, as owners see it (usageRunView in
 * usage-history.js): the site and part of it, the purpose, credits and tokens. No model or provider.
 */
export async function listClaudeUsage(userId, page) {
  const runs = await claudeUsage().aggregate(usageRunsPipeline(userId, page)).toArray();
  const siteIds = [...new Set(runs.flatMap((run) => run.requests.map((r) => r.siteId)).filter((id) => typeof id === "number"))];
  const sites = siteIds.length ? await siteCopies().find({ _id: { $in: siteIds } }, { projection: { displayName: 1, fullName: 1 } }).toArray() : [];
  const names = new Map(sites.map((s) => [s._id, (typeof s.displayName === "string" && s.displayName) || String(s.fullName ?? "").split("/").pop() || null]));
  return runs.map((run) => usageRunView(run, names));
}

/** The aggregation behind usageByPurpose: charged credits and tokens per kind and command. */
export function usageByPurposePipeline(userId) {
  const sum = (field) => ({ $sum: { $ifNull: [`$${field}`, 0] } });
  return [
    { $match: { userId } },
    {
      $group: {
        _id: { kind: "$kind", command: { $ifNull: ["$command", null] } },
        credits: { $sum: { $cond: [{ $eq: ["$charged", true] }, { $ifNull: ["$credits", 0] }, 0] } },
        ...Object.fromEntries(TOKEN_FIELDS.map((f) => [f, sum(f)])),
      },
    },
  ];
}

/**
 * The account's use merged (`credits`: everything charged, from the one balance) and split by
 * purpose ("Changing a page", "Answering your message"...), never by provider.
 */
export async function usageByPurpose(userId) {
  return usageSummary(await claudeUsage().aggregate(usageByPurposePipeline(userId)).toArray());
}

/** The account's credit purchases, newest first. */
export async function listCreditPurchases(userId, page) {
  return (await historyPage(creditPurchases(), userId, page)).map(purchaseView);
}

export const PURCHASE_STATUSES = ["pending", "paid", "failed", "expired", "refunded", "part-refunded", "disputed"];

/** A purchase as the admin sees it: everything stored, with the account as it is now. */
function adminPurchaseView(doc) {
  const { _id, userId, account, credited: _c, ...rest } = doc;
  return {
    id: _id.toHexString(),
    ...rest,
    account: account ? { id: userId, email: account.email ?? null, name: account.name ?? null } : { id: userId, deleted: true },
  };
}

/**
 * Every account's purchases for the admin, newest first, a page at a time (`before`, `limit`).
 * `status`, `provider` ("stripe", "demo") and `mode` ("live", "test") narrow it; `q` finds a buyer
 * by email or name (then or now) or a payment by its Stripe id.
 */
export async function listAllPurchases({ before = null, since = null, limit = 50, status = null, provider = null, mode = null, q = "" }) {
  const match = {
    ...((before || since) && { createdAt: { ...(before && { $lt: before }), ...(since && { $gte: since }) } }),
    ...(status && { status }),
    ...(provider && { provider }),
    ...(mode && { livemode: mode === "live" }),
  };
  const text = q.trim();
  const pattern = text && { $regex: text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const docs = await creditPurchases()
    .aggregate([
      { $match: match },
      { $sort: { createdAt: -1 } },
      {
        $lookup: {
          from: "users",
          let: { id: { $convert: { input: "$userId", to: "objectId", onError: null, onNull: null } } },
          pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$id"] } } }, { $project: { email: 1, name: 1 } }],
          as: "account",
        },
      },
      { $set: { account: { $first: "$account" } } },
      ...(text
        ? [
            {
              $match: {
                $or: [
                  { "buyer.email": pattern },
                  { "buyer.name": pattern },
                  { "account.email": pattern },
                  { "account.name": pattern },
                  { stripeSessionId: text },
                  { paymentIntentId: text },
                ],
              },
            },
          ]
        : []),
      { $limit: limit },
    ])
    .toArray();
  return docs.map(adminPurchaseView);
}

const PAID_STATUSES = ["paid", "refunded", "part-refunded", "disputed"];

/** Paid Stripe purchases (live or test) paid between `start` and `end`, for purchase-insights.js. */
export async function paidPurchasesBetween({ start, end, live }) {
  return creditPurchases()
    .find(
      { provider: "stripe", livemode: live ? true : { $ne: true }, status: { $in: PAID_STATUSES }, paidAt: { $gte: start, $lt: end } },
      { projection: { userId: 1, buyer: 1, credits: 1, refundedCredits: 1, priceCents: 1, amountPaidCents: 1, feeCents: 1, refundedCents: 1, disputedCents: 1, status: 1, provider: 1, paidAt: 1 } },
    )
    .toArray();
}

/** How many purchases there are in each status, all time (the Purchases page's status filter). */
export async function purchaseStatusCounts() {
  const rows = await creditPurchases().aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]).toArray();
  return Object.fromEntries(rows.map((r) => [r._id, r.count]));
}

/**
 * Money taken through Stripe, all time and in the last 30 days, live and test apart: purchases,
 * amount paid, Stripe's fees, refunded and disputed amounts, and credits sold and taken back.
 */
export async function purchaseTotals() {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sums = {
    purchases: { $sum: 1 },
    paidCents: { $sum: { $ifNull: ["$amountPaidCents", 0] } },
    feeCents: { $sum: { $ifNull: ["$feeCents", 0] } },
    // Paid purchases Stripe hasn't reported a fee for yet: estimated in credits.js (estimatedFeeCents).
    unreportedPaidCents: { $sum: { $cond: [{ $isNumber: "$feeCents" }, 0, { $ifNull: ["$amountPaidCents", 0] }] } },
    unreportedCount: { $sum: { $cond: [{ $isNumber: "$feeCents" }, 0, 1] } },
    refundedCents: { $sum: { $ifNull: ["$refundedCents", 0] } },
    disputedCents: { $sum: { $ifNull: ["$disputedCents", 0] } },
    credits: { $sum: "$credits" },
    creditsTakenBack: { $sum: { $ifNull: ["$refundedCredits", 0] } },
  };
  const [row] = await creditPurchases()
    .aggregate([
      { $match: { provider: "stripe", status: { $in: PAID_STATUSES } } },
      {
        $facet: {
          allTime: [{ $group: { _id: { $eq: ["$livemode", true] }, ...sums } }],
          last30Days: [{ $match: { paidAt: { $gte: since } } }, { $group: { _id: { $eq: ["$livemode", true] }, ...sums } }],
        },
      },
    ])
    .toArray();
  const empty = Object.fromEntries(Object.keys(sums).map((k) => [k, 0]));
  const byMode = (groups) => {
    const live = groups.find((g) => g._id === true);
    const test = groups.find((g) => g._id === false);
    const strip = (g) => (g ? (({ _id, ...t }) => t)(g) : { ...empty });
    return { live: strip(live), test: strip(test) };
  };
  const pending = await creditPurchases().countDocuments({ provider: "stripe", status: "pending" });
  return { currency: "usd", allTime: byMode(row.allTime), last30Days: byMode(row.last30Days), pending };
}

/* ------------------------------------------------------ provider health */

// What the app's own keys cost and how they're holding up (provider-health.js). Spend comes from
// claudeUsage (charged requests ran on the app's keys); providerErrors keeps the providers' refusals
// for 30 days; providerCosts keeps each day's check against a provider's own cost report.

const providerErrors = () => db.collection("providerErrors");
const providerCosts = () => db.collection("providerCosts");

/** Credits charged per provider since `since` (claudeUsage at the app's prices). */
export async function chargedByProvider(since) {
  const rows = await claudeUsage()
    .aggregate([
      { $match: { charged: true, createdAt: { $gte: since } } },
      { $group: { _id: "$model", credits: { $sum: { $ifNull: ["$credits", 0] } } } },
    ])
    .toArray();
  const totals = Object.fromEntries(PROVIDERS.map((p) => [p, 0]));
  for (const row of rows) totals[providerOf(row._id)] += row.credits;
  return totals;
}

/** Credits charged per provider per UTC day (`YYYY-MM-DD`) since `since`. */
export async function chargedByProviderPerDay(since) {
  const rows = await claudeUsage()
    .aggregate([
      { $match: { charged: true, createdAt: { $gte: since } } },
      {
        $group: {
          _id: { day: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "UTC" } }, model: "$model" },
          credits: { $sum: { $ifNull: ["$credits", 0] } },
        },
      },
    ])
    .toArray();
  const days = {};
  for (const { _id, credits } of rows) {
    days[_id.day] ??= Object.fromEntries(PROVIDERS.map((p) => [p, 0]));
    days[_id.day][providerOf(_id.model)] += credits;
  }
  return days;
}

/** The credits every account still has to spend: what they could still use on the app's keys. */
export async function outstandingCredits() {
  const [row] = await users()
    .aggregate([
      { $match: { "credits.balance": { $gt: 0 } } },
      { $group: { _id: null, credits: { $sum: "$credits.balance" }, accounts: { $sum: 1 } } },
    ])
    .toArray();
  return { credits: row?.credits ?? 0, accounts: row?.accounts ?? 0 };
}

/**
 * The admin's activity report for `start`-`end` (instants, end excluded), days counted in `zone`:
 * credits bought (by when they were paid), free credits given to new accounts, and credits used
 * per provider. `days` has one row per local day with any of it; `users` the `userLimit` accounts
 * that used or bought the most, each with its balance now.
 */
export async function creditActivity({ start, end, zone, userLimit = 100 }) {
  const range = { $gte: start, $lt: end };
  const day = (field) => ({ $dateToString: { format: "%Y-%m-%d", date: field, timezone: zone } });
  const [usageRows, purchaseRows, signupRows] = await Promise.all([
    claudeUsage()
      .aggregate([
        { $match: { charged: true, createdAt: range } },
        {
          $group: {
            _id: { userId: "$userId", model: "$model", day: day("$createdAt") },
            credits: { $sum: { $ifNull: ["$credits", 0] } },
            requests: { $sum: 1 },
          },
        },
      ])
      .toArray(),
    creditPurchases()
      .aggregate([
        { $match: { status: { $in: PAID_STATUSES }, paidAt: range } },
        {
          $group: {
            _id: { userId: "$userId", provider: "$provider", day: day("$paidAt") },
            purchases: { $sum: 1 },
            credits: { $sum: "$credits" },
            paidCents: { $sum: { $ifNull: ["$amountPaidCents", 0] } },
            refundedCents: { $sum: { $add: [{ $ifNull: ["$refundedCents", 0] }, { $ifNull: ["$disputedCents", 0] }] } },
            creditsTakenBack: { $sum: { $ifNull: ["$refundedCredits", 0] } },
            feeCents: { $sum: { $ifNull: ["$feeCents", 0] } },
            // Paid purchases Stripe hasn't reported a fee for yet: estimated in credits.js (estimatedFeeCents).
            unreportedPaidCents: { $sum: { $cond: [{ $isNumber: "$feeCents" }, 0, { $ifNull: ["$amountPaidCents", 0] }] } },
            unreportedCount: { $sum: { $cond: [{ $isNumber: "$feeCents" }, 0, 1] } },
          },
        },
      ])
      .toArray(),
    users()
      .aggregate([
        { $match: { createdAt: range } },
        { $group: { _id: day("$createdAt"), accounts: { $sum: 1 }, credits: { $sum: { $ifNull: ["$credits.granted", 0] } } } },
      ])
      .toArray(),
  ]);

  const usageZero = () => Object.fromEntries(PROVIDERS.map((p) => [p, { credits: 0, requests: 0 }]));
  // Paid purchases only (not demo ones), for each day's and account's profit.
  const moneyZero = () => ({ boughtCredits: 0, paidCents: 0, purchases: 0, paidCredits: 0, refundedCents: 0, creditsTakenBack: 0, feeCents: 0, unreportedPaidCents: 0, unreportedCount: 0 });
  const totals = {
    purchases: { count: 0, credits: 0, paidCents: 0, refundedCents: 0, creditsTakenBack: 0, feeCents: 0, unreportedPaidCents: 0, unreportedCount: 0, demoCount: 0, demoCredits: 0 },
    free: { accounts: 0, credits: 0 },
    usage: usageZero(),
  };
  const days = new Map();
  const dayRow = (d) => {
    if (!days.has(d)) days.set(d, { day: d, ...moneyZero(), freeCredits: 0, newAccounts: 0, used: usageZero() });
    return days.get(d);
  };
  const people = new Map();
  const person = (id) => {
    if (!people.has(id)) people.set(id, { userId: id, ...moneyZero(), used: usageZero() });
    return people.get(id);
  };

  for (const { _id, credits, requests } of usageRows) {
    const provider = providerOf(_id.model);
    for (const usage of [totals.usage, dayRow(_id.day).used, person(_id.userId).used]) {
      usage[provider].credits += credits;
      usage[provider].requests += requests;
    }
  }
  for (const { _id, purchases, credits, paidCents, refundedCents, creditsTakenBack, feeCents, unreportedPaidCents, unreportedCount } of purchaseRows) {
    const p = totals.purchases;
    const demo = _id.provider === "demo";
    if (demo) {
      p.demoCount += purchases;
      p.demoCredits += credits;
    } else {
      p.count += purchases;
      p.credits += credits;
      p.paidCents += paidCents;
      p.refundedCents += refundedCents;
      p.creditsTakenBack += creditsTakenBack;
      p.feeCents += feeCents;
      p.unreportedPaidCents += unreportedPaidCents;
      p.unreportedCount += unreportedCount;
    }
    for (const row of [dayRow(_id.day), person(_id.userId)]) {
      row.boughtCredits += credits;
      row.purchases += purchases;
      if (demo) continue;
      row.paidCents += paidCents;
      row.paidCredits += credits;
      row.refundedCents += refundedCents;
      row.creditsTakenBack += creditsTakenBack;
      row.feeCents += feeCents;
      row.unreportedPaidCents += unreportedPaidCents;
      row.unreportedCount += unreportedCount;
    }
  }
  for (const { _id, accounts, credits } of signupRows) {
    totals.free.accounts += accounts;
    totals.free.credits += credits;
    const d = dayRow(_id);
    d.newAccounts += accounts;
    d.freeCredits += credits;
  }

  const usedOf = (row) => PROVIDERS.reduce((sum, p) => sum + row.used[p].credits, 0);
  const ranked = [...people.values()].sort((a, b) => usedOf(b) - usedOf(a) || b.boughtCredits - a.boughtCredits);
  const shown = ranked.slice(0, userLimit);
  const accounts = await users()
    .find({ _id: { $in: shown.map((r) => objectId(r.userId)).filter(Boolean) } }, { projection: { email: 1, name: 1, "credits.balance": 1 } })
    .toArray();
  const byId = new Map(accounts.map((a) => [a._id.toHexString(), a]));

  return {
    totals: { ...totals, usedCredits: usedOf({ used: totals.usage }) },
    days: [...days.values()].sort((a, b) => (a.day < b.day ? 1 : -1)),
    users: shown.map((r) => {
      const account = byId.get(r.userId);
      return {
        ...r,
        usedCredits: usedOf(r),
        email: account?.email ?? null,
        name: account?.name ?? null,
        deleted: !account,
        balance: account ? (account.credits?.balance ?? 0) : null,
      };
    }),
    userCount: ranked.length,
  };
}

export async function recordProviderError({ provider, kind, status, message }) {
  await providerErrors().insertOne({ provider, kind, status, message: String(message ?? "").slice(0, 500), at: new Date() });
}

/** Per provider: how many errors of each kind since `since`, and the latest one. */
export async function providerErrorSummary(since) {
  const rows = await providerErrors()
    .aggregate([
      { $match: { at: { $gte: since } } },
      { $sort: { at: -1 } },
      { $group: { _id: { provider: "$provider", kind: "$kind" }, count: { $sum: 1 }, latest: { $first: "$$ROOT" } } },
    ])
    .toArray();
  const summary = {};
  for (const { _id, count, latest } of rows) {
    const entry = (summary[_id.provider] ??= { counts: {}, latest: null });
    entry.counts[_id.kind] = count;
    if (!entry.latest || latest.at > entry.latest.at) entry.latest = { kind: latest.kind, status: latest.status, message: latest.message, at: latest.at };
  }
  return summary;
}

/** One day's check of a provider's cost report against what the app recorded. */
export async function saveProviderCost(provider, day, check) {
  await providerCosts().updateOne({ _id: `${provider}:${day}` }, { $set: { provider, day, ...check, checkedAt: new Date() } }, { upsert: true });
}

/** The cost checks since `sinceDay` (`YYYY-MM-DD`), newest first. */
export async function listProviderCosts(sinceDay) {
  const docs = await providerCosts().find({ day: { $gte: sinceDay } }).sort({ day: -1 }).toArray();
  return docs.map(({ _id, ...rest }) => rest);
}

/* ------------------------------------------------------------ app settings */

/** An app-wide setting's document (`{ _id, value, updatedAt, updatedBy }`), or null when never set. */
export function getAppSetting(name) {
  return appSettings().findOne({ _id: name });
}

/** Saves an app-wide setting, recording which admin changed it. */
export async function setAppSetting(name, value, updatedBy) {
  await appSettings().updateOne({ _id: name }, { $set: { value, updatedAt: new Date(), updatedBy } }, { upsert: true });
}

/* -------------------------------------------------------------- analytics */

// A site's visit counting (analytics.js). Its settings are siteCopies.analytics:
// { key, enabled, hosts, updatedAt }. `key` is the random id the site's pages send
// their visits with; `hosts` are the addresses it's published at, the only ones
// whose visits count. Only the copy's creator (siteCopies.userId) sees any of it.

/** The site's creator and analytics settings, or null when it isn't a recorded copy. */
export async function findSiteAnalytics(siteId) {
  if (typeof siteId !== "number") return null;
  const doc = await siteCopies().findOne({ _id: siteId }, { projection: { userId: 1, fullName: 1, analytics: 1 } });
  return doc ? { userId: doc.userId ?? null, fullName: doc.fullName, analytics: doc.analytics ?? null } : null;
}

/** Changes the site's analytics settings (fields of siteCopies.analytics). */
export async function updateSiteAnalytics(siteId, fields) {
  const set = Object.fromEntries(Object.entries(fields).map(([k, v]) => [`analytics.${k}`, v]));
  await siteCopies().updateOne({ _id: siteId }, { $set: { ...set, "analytics.updatedAt": new Date() } });
}

/** The site a visit's key belongs to: `{ siteId, enabled, hosts }`, or null. */
export async function findSiteByAnalyticsKey(key) {
  const doc = await siteCopies().findOne({ "analytics.key": key }, { projection: { analytics: 1 } });
  return doc ? { siteId: doc._id, enabled: doc.analytics.enabled === true, hosts: doc.analytics.hosts ?? [] } : null;
}

export async function insertAnalyticsEvents(events) {
  if (events.length) await analyticsEvents().insertMany(events, { ordered: false });
}

/** Runs an aggregation over one site's events from `from` (inclusive) to `to` (exclusive). */
export function aggregateAnalytics(siteId, from, to, pipeline) {
  return analyticsEvents()
    .aggregate([{ $match: { siteId, at: { $gte: from, $lt: to } } }, ...pipeline], { allowDiskUse: true })
    .toArray();
}

export async function hasAnalyticsEvents(siteId) {
  return Boolean(await analyticsEvents().findOne({ siteId }, { projection: { _id: 1 } }));
}

export async function deleteAnalyticsEvents(siteId) {
  const result = await analyticsEvents().deleteMany({ siteId });
  return result.deletedCount;
}

/** Today's salt (UTC), made by whichever request needs it first. */
export async function analyticsSaltFor(day) {
  await analyticsSalts().updateOne(
    { _id: day },
    { $setOnInsert: { salt: randomBytes(32).toString("hex"), createdAt: new Date() } },
    { upsert: true },
  ).catch((err) => {
    // Two first requests at once: the other one made it.
    if (err?.code !== 11000) throw err;
  });
  return (await analyticsSalts().findOne({ _id: day })).salt;
}

/* -------------------------------------------------------------- site agent */

// The chat helper on a published site (site-agent.js). Its settings are siteCopies.agent:
// { key, enabled, hosts, url, hostsCheckedAt, name, greeting, tone, goals, dailyCredits, pages,
// updatedAt }. Like analytics, only the copy's creator sees or changes any of it. Each visitor
// session is one agentSessions document, kept AGENT_RETENTION_DAYS after its last activity.

/** How long a visitor session is kept after its last activity (the TTL index on agentSessions.expireAt). */
export const AGENT_RETENTION_DAYS = 90;

/** The site's creator and agent settings, or null when it isn't a recorded copy. */
export async function findSiteAgent(siteId) {
  if (typeof siteId !== "number") return null;
  const doc = await siteCopies().findOne({ _id: siteId }, { projection: { userId: 1, fullName: 1, agent: 1 } });
  return doc ? { userId: doc.userId ?? null, fullName: doc.fullName, agent: doc.agent ?? null } : null;
}

/** Changes the site's agent settings (fields of siteCopies.agent). */
export async function updateSiteAgent(siteId, fields) {
  const set = Object.fromEntries(Object.entries(fields).map(([k, v]) => [`agent.${k}`, v]));
  await siteCopies().updateOne({ _id: siteId }, { $set: { ...set, "agent.updatedAt": new Date() } });
}

/** The site a widget's key belongs to: `{ siteId, userId, agent }`, or null. */
export async function findSiteByAgentKey(key) {
  const doc = await siteCopies().findOne({ "agent.key": key }, { projection: { userId: 1, agent: 1 } });
  return doc ? { siteId: doc._id, userId: doc.userId ?? null, agent: doc.agent } : null;
}

const agentSessionId = (siteId, sid) => `${siteId}:${sid}`;
const agentExpiry = (from) => new Date(from.getTime() + AGENT_RETENTION_DAYS * 24 * 60 * 60_000);

export async function findAgentSession(siteId, sid) {
  return agentSessions().findOne({ _id: agentSessionId(siteId, sid) });
}

/** Saves a visitor session whole (one request at a time per session: site-agent.js queues them). */
export async function saveAgentSession(session) {
  const { _id: _ignored, ...doc } = session;
  await agentSessions().replaceOne(
    { _id: agentSessionId(session.siteId, session.sid) },
    { ...doc, expireAt: agentExpiry(new Date(session.lastSeenAt)) },
    { upsert: true },
  );
}

/** Sets a suggestion's outcome, once (a later report doesn't change it). True when it was set. */
export async function setAgentOutcome(siteId, sid, id, outcome, at = new Date()) {
  const result = await agentSessions().updateOne(
    { _id: agentSessionId(siteId, sid), suggestions: { $elemMatch: { id, outcome: null } } },
    { $set: { "suggestions.$.outcome": outcome, "suggestions.$.outcomeAt": at, lastSeenAt: at, expireAt: agentExpiry(at) } },
  );
  return result.modifiedCount > 0;
}

/** The widget put a suggestion on screen (so it isn't offered again on the next page). */
export async function setAgentShown(siteId, sid, id, at = new Date()) {
  await agentSessions().updateOne({ _id: agentSessionId(siteId, sid), suggestions: { $elemMatch: { id } } }, { $set: { "suggestions.$.shownAt": at, lastSeenAt: at } });
}

/**
 * Sessions that started from `from` to `to` (Dates) and had suggestions or questions, newest
 * first, `limit` at a time; `before` (a Date) pages back by start.
 */
export async function listAgentSessions(siteId, { from, to, before = null, limit = 25 }) {
  const startedAt = { $gte: from, $lt: before && before < to ? before : to };
  return agentSessions()
    .find(
      { siteId, startedAt, $or: [{ "suggestions.0": { $exists: true } }, { "questions.0": { $exists: true } }] },
      { projection: { sid: 1, startedAt: 1, lastSeenAt: 1, device: 1, pages: 1, suggestions: 1, questions: 1, "memory.visit": 1, "memory.ref": 1 } },
    )
    .sort({ startedAt: -1 })
    .limit(limit)
    .toArray();
}

/**
 * Totals for sessions that started from `from` to `to`: sessions, suggestions by outcome (an
 * unanswered one in a session quiet since `quietBefore` counts as ignored), questions.
 */
export async function agentTotals(siteId, { from, to, quietBefore }) {
  const [row] = await agentSessions()
    .aggregate([
      { $match: { siteId, startedAt: { $gte: from, $lt: to } } },
      {
        $project: {
          quiet: { $lt: ["$lastSeenAt", quietBefore] },
          questions: { $size: { $ifNull: ["$questions", []] } },
          suggestions: { $ifNull: ["$suggestions", []] },
          returning: { $cond: [{ $gt: [{ $ifNull: ["$memory.visit", 0] }, 1] }, 1, 0] },
        },
      },
      {
        $project: {
          questions: 1,
          returning: 1,
          // Reached the screen: the widget said so, or the visitor answered it.
          shown: {
            $size: {
              $filter: {
                input: "$suggestions",
                cond: { $or: [{ $gt: ["$$this.shownAt", null] }, { $in: ["$$this.outcome", ["accepted", "dismissed"]] }] },
              },
            },
          },
          accepted: { $size: { $filter: { input: "$suggestions", cond: { $eq: ["$$this.outcome", "accepted"] } } } },
          dismissed: { $size: { $filter: { input: "$suggestions", cond: { $eq: ["$$this.outcome", "dismissed"] } } } },
          ignored: {
            $size: {
              $filter: {
                input: "$suggestions",
                cond: { $or: [{ $eq: ["$$this.outcome", "ignored"] }, { $and: ["$quiet", { $eq: ["$$this.outcome", null] }] }] },
              },
            },
          },
          reached: { $size: { $filter: { input: "$suggestions", cond: { $ne: [{ $ifNull: ["$$this.reachedAt", null] }, null] } } } },
        },
      },
      {
        $group: {
          _id: null,
          sessions: { $sum: 1 },
          shown: { $sum: "$shown" },
          accepted: { $sum: "$accepted" },
          dismissed: { $sum: "$dismissed" },
          ignored: { $sum: "$ignored" },
          reached: { $sum: "$reached" },
          questions: { $sum: "$questions" },
          returning: { $sum: "$returning" },
        },
      },
    ])
    .toArray();
  return { sessions: 0, shown: 0, accepted: 0, dismissed: 0, ignored: 0, reached: 0, questions: 0, returning: 0, ...(row ? { ...row, _id: undefined } : {}) };
}

// Answers from before the agent said whether the site held the answer: its usual way of saying no.
const NOT_FOUND_WORDS = /\b(not sure|don't know|do not know|couldn't find|could not find|isn't (on|in) (our|the|this)|no information|doesn't (say|mention))\b/i;

/**
 * What the owner learns from every visit from `from` to `to` (the History's Insights): visits and
 * suggestions per local day (`tz`), how each kind of suggestion and each place suggested did,
 * what visitors rested on and clicked most, what they asked (and what the site couldn't answer),
 * and their devices.
 */
export async function agentInsights(siteId, { from, to, tz }) {
  const match = { $match: { siteId, startedAt: { $gte: from, $lt: to } } };
  const reachedScreen = { $or: [{ $gt: ["$suggestions.shownAt", null] }, { $in: ["$suggestions.outcome", ["accepted", "dismissed"]] }] };
  const suggestionGroup = (key) => [
    match,
    { $unwind: "$suggestions" },
    {
      $group: {
        _id: key,
        made: { $sum: 1 },
        shown: { $sum: { $cond: [reachedScreen, 1, 0] } },
        accepted: { $sum: { $cond: [{ $eq: ["$suggestions.outcome", "accepted"] }, 1, 0] } },
        dismissed: { $sum: { $cond: [{ $eq: ["$suggestions.outcome", "dismissed"] }, 1, 0] } },
        reached: { $sum: { $cond: [{ $ne: [{ $ifNull: ["$suggestions.reachedAt", null] }, null] }, 1, 0] } },
      },
    },
    { $sort: { made: -1 } },
    { $limit: 20 },
  ];
  const [days, triggers, targets, interests, devices, asked] = await Promise.all([
    agentSessions()
      .aggregate([
        match,
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$startedAt", timezone: tz } },
            visits: { $sum: 1 },
            suggestions: { $sum: { $size: { $ifNull: ["$suggestions", []] } } },
            accepted: { $sum: { $size: { $filter: { input: { $ifNull: ["$suggestions", []] }, cond: { $eq: ["$$this.outcome", "accepted"] } } } } },
            questions: { $sum: { $size: { $ifNull: ["$questions", []] } } },
          },
        },
        { $sort: { _id: 1 } },
      ])
      .toArray(),
    agentSessions().aggregate(suggestionGroup("$suggestions.trigger")).toArray(),
    agentSessions().aggregate(suggestionGroup("$suggestions.target")).toArray(),
    agentSessions()
      .aggregate([
        match,
        { $project: { things: { $objectToArray: { $ifNull: ["$interests", {}] } } } },
        { $unwind: "$things" },
        {
          $group: {
            _id: "$things.k",
            label: { $last: "$things.v.label" },
            link: { $last: "$things.v.link" },
            visitors: { $sum: 1 },
            hover: { $sum: { $ifNull: ["$things.v.hover", 0] } },
            clicks: { $sum: { $ifNull: ["$things.v.clicks", 0] } },
          },
        },
        { $sort: { visitors: -1, hover: -1 } },
        { $limit: 12 },
      ])
      .toArray(),
    agentSessions()
      .aggregate([match, { $group: { _id: { $ifNull: ["$device", "Unknown"] }, visits: { $sum: 1 } } }, { $sort: { visits: -1 } }])
      .toArray(),
    agentSessions()
      .aggregate([
        match,
        { $unwind: "$questions" },
        { $sort: { "questions.at": -1 } },
        { $limit: 500 },
        { $project: { _id: 0, question: "$questions.question", answer: "$questions.answer", offTopic: "$questions.offTopic", unanswered: "$questions.unanswered", at: "$questions.at" } },
      ])
      .toArray(),
  ]);

  // Questions grouped by their words (case, spacing and end punctuation aside).
  const keyOf = (q) => String(q ?? "").toLowerCase().replace(/[\s?!.]+$/g, "").replace(/\s+/g, " ").trim();
  const grouped = new Map();
  const unanswered = new Map();
  let offTopic = 0;
  for (const q of asked) {
    if (q.offTopic) {
      offTopic += 1;
      continue;
    }
    const key = keyOf(q.question);
    if (!key) continue;
    const entry = grouped.get(key) ?? { question: q.question, count: 0, lastAt: q.at };
    entry.count += 1;
    grouped.set(key, entry);
    const missed = q.unanswered === true || (q.unanswered === undefined && q.answer && NOT_FOUND_WORDS.test(q.answer));
    if (missed) {
      const gap = unanswered.get(key) ?? { question: q.question, count: 0, lastAt: q.at };
      gap.count += 1;
      unanswered.set(key, gap);
    }
  }
  const top = (map) => [...map.values()].sort((a, b) => b.count - a.count || new Date(b.lastAt) - new Date(a.lastAt)).slice(0, 10);
  const row = ({ _id, ...rest }) => rest;
  return {
    days: days.map((d) => ({ day: d._id, ...row(d) })),
    triggers: triggers.map((t) => ({ trigger: t._id ?? "other", ...row(t) })),
    targets: targets.filter((t) => t._id).map((t) => ({ target: t._id, ...row(t) })),
    interests: interests.map((t) => ({ label: t.label ?? null, link: t.link ?? null, visitors: t.visitors, seconds: Math.round(t.hover / 1000), clicks: t.clicks })),
    devices: devices.map((d) => ({ device: d._id, visits: d.visits })),
    questions: { total: asked.length, offTopic, top: top(grouped), unanswered: top(unanswered) },
  };
}

/** The latest activity of any visitor session on the site, or null. */
export async function lastAgentActivity(siteId) {
  const doc = await agentSessions().find({ siteId }, { projection: { lastSeenAt: 1 } }).sort({ startedAt: -1 }).limit(1).next();
  return doc?.lastSeenAt ?? null;
}

export async function deleteAgentSessions(siteId) {
  const [result] = await Promise.all([agentSessions().deleteMany({ siteId }), agentVisitors().deleteMany({ siteId })]);
  return result.deletedCount;
}

const agentVisitorId = (siteId, vid) => `${siteId}:${vid}`;

export async function findAgentVisitor(siteId, vid) {
  return agentVisitors().findOne({ _id: agentVisitorId(siteId, vid) });
}

/** Saves a returning visitor whole; kept `days` after `lastSeenAt`. */
export async function saveAgentVisitor(visitor, days) {
  const { _id: _ignored, ...doc } = visitor;
  const expireAt = new Date(new Date(visitor.lastSeenAt).getTime() + days * 24 * 60 * 60_000);
  await agentVisitors().replaceOne({ _id: agentVisitorId(visitor.siteId, visitor.vid) }, { ...doc, expireAt }, { upsert: true });
}

/** The site's cookie banner said no: the visitor's record, and the memory a current visit holds of it. */
export async function forgetAgentVisitor(siteId, vid, sid) {
  await Promise.all([
    agentVisitors().deleteOne({ _id: agentVisitorId(siteId, vid) }),
    sid ? agentSessions().updateOne({ _id: agentSessionId(siteId, sid) }, { $unset: { memory: "" } }) : null,
  ]);
}

// What a forgotten visitor's record keeps: only that it was forgotten (agentVisitors above).
const FORGOTTEN = { forgotten: true, interests: {}, pages: [], suggestions: [], questions: [], visits: 0, lastSid: null };

/**
 * The owner forgets remembered visitors: one (`ref`, from History) or all of them. What was
 * learned is deleted, visits stop showing them as returning, and their ids aren't remembered again
 * while they keep coming back. Returns how many were forgotten.
 */
export async function forgetAgentVisitors(siteId, ref = null) {
  const match = ref ? { siteId, ref, forgotten: { $ne: true } } : { siteId, forgotten: { $ne: true } };
  const [result] = await Promise.all([
    agentVisitors().updateMany(match, { $set: FORGOTTEN }),
    agentSessions().updateMany(ref ? { siteId, "memory.ref": ref } : { siteId, memory: { $exists: true } }, { $unset: { memory: "" } }),
  ]);
  return result.modifiedCount;
}

/** The remember feature turned off: every visitor record of the site goes, at once. */
export async function deleteAgentVisitors(siteId) {
  await Promise.all([agentVisitors().deleteMany({ siteId }), agentSessions().updateMany({ siteId, memory: { $exists: true } }, { $unset: { memory: "" } })]);
}

/** How many visitors the agent remembers on the site now. */
export async function countAgentVisitors(siteId) {
  return agentVisitors().countDocuments({ siteId, forgotten: { $ne: true } });
}

/** The site agent's requests for this site since `since`, by command (suggest, answer): how many and their credits and tokens. */
export async function agentCostsSince(userId, siteId, since) {
  const rows = await claudeUsage()
    .aggregate([
      { $match: { siteId, kind: "site-agent", userId, createdAt: { $gte: since } } },
      {
        $group: {
          _id: "$command",
          requests: { $sum: 1 },
          credits: { $sum: "$credits" },
          input: { $sum: { $add: [{ $ifNull: ["$inputTokens", 0] }, { $ifNull: ["$cacheReadTokens", 0] }, { $ifNull: ["$cacheWriteTokens", 0] }] } },
          output: { $sum: { $ifNull: ["$outputTokens", 0] } },
        },
      },
    ])
    .toArray();
  return Object.fromEntries(rows.map((r) => [r._id, { requests: r.requests, credits: r.credits, input: r.input, output: r.output }]));
}

/** Credits the site agent charged its owner for this site since `since` (a Date). */
export async function agentCreditsSince(userId, siteId, since, until = null) {
  const [row] = await claudeUsage()
    .aggregate([
      { $match: { siteId, kind: "site-agent", userId, charged: true, createdAt: until ? { $gte: since, $lt: until } : { $gte: since } } },
      { $group: { _id: null, credits: { $sum: "$credits" } } },
    ])
    .toArray();
  return row?.credits ?? 0;
}

/**
 * What finished jobs and assistant answers cost across every account since `since`, for the
 * assistant's estimate_cost: one row per job (runId), with its credits and whether a fast model
 * (DeepSeek or OpenAI, through the proxy) did it. Recomputed by assistant/estimate.js at most hourly.
 */
export async function recentJobCosts(since) {
  return claudeUsage()
    .aggregate([
      { $match: { createdAt: { $gte: since }, kind: { $in: ["command", "assistant"] }, runId: { $ne: null } } },
      { $group: { _id: { runId: "$runId", kind: "$kind", command: "$command" }, credits: { $sum: "$credits" }, models: { $addToSet: "$model" } } },
      { $project: { _id: 0, kind: "$_id.kind", command: "$_id.command", credits: 1, models: 1 } },
    ])
    .toArray();
}
