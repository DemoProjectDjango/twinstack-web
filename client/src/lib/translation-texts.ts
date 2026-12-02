/**
 * The words people read in a page's file (a site's content/…/*.md), for translating it by hand
 * text by text instead of in the raw file: the frontmatter fields visitors or search engines see,
 * the text between HTML tags (split around {{ … }} template tags, which stay as they are), and the
 * alt, title, aria-label and placeholder attributes. Scripts, styles and comments are skipped.
 *
 * `textsOf(file)` lists them with where they are; `withTexts(file, values)` puts new values back in
 * the same places, escaping what HTML needs, so the page's tags, template tags and addresses can't
 * change. A translation made from the page has the same texts in the same order, which is how the
 * original and the translation are paired (`pairTexts`).
 */

export type PageText = {
  /** Where the text sits in the file: [start, end). */
  start: number;
  end: number;
  /** The text as people read it (entities decoded). */
  text: string;
  /** What it is, for the owner: "title", "h1", "button", "picture description"… */
  kind: string;
  /** How it's written back: inside an element, an attribute value, or a frontmatter value (quoted or not). */
  place: "body" | "attribute" | "field" | "quoted-field";
};

// Frontmatter fields people read (twinstack-site's TRANSLATED_FIELDS, the one-line ones).
const FIELDS = ["title", "description", "excerpt", "tagline", "shortTitle", "navLabel", "menuLabel", "parentLabel", "metaTitle", "metaDescription", "ogImageAlt", "category"];
const ATTRIBUTES: Record<string, string> = { alt: "picture description", title: "tooltip", "aria-label": "label for screen readers", placeholder: "placeholder" };
const FIELD_KIND: Record<string, string> = { title: "title", description: "description", metaTitle: "search title", metaDescription: "search description", menuLabel: "menu label", navLabel: "menu label" };
const SKIP_ELEMENTS = /^(script|style|svg|template|code|pre)$/i;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+|#39);/gi, (whole, code: string) => {
    if (ENTITIES[code.toLowerCase()]) return ENTITIES[code.toLowerCase()];
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 ? String.fromCodePoint(n) : whole;
    }
    return whole;
  });
const encodeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/ /g, "&nbsp;");
const encodeAttribute = (s: string) => encodeText(s).replace(/"/g, "&quot;");
// {{ … }} has to stay a template tag, never typed as text.
const noTemplate = (s: string) => s.replace(/\{\{/g, "{ {").replace(/\}\}/g, "} }");

const hasWords = (s: string) => /\p{L}/u.test(s);

/** Every text people read in `file`, in order. */
export function textsOf(file: string): PageText[] {
  const out: PageText[] = [];
  const front = /^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/.exec(file);
  let bodyStart = 0;
  if (front) {
    bodyStart = front[0].length;
    const headStart = file.indexOf(front[1]);
    const line = /^([A-Za-z0-9_]+):[ \t]*(.*)$/gm;
    for (let m = line.exec(front[1]); m; m = line.exec(front[1])) {
      const [, key, raw] = m;
      if (!FIELDS.includes(key) || !raw.trim()) continue;
      const valueStart = headStart + m.index + m[0].length - raw.length;
      const quoted = /^(["']).*\1\s*$/.test(raw.trim());
      if (quoted) {
        const inner = raw.trim().slice(1, -1);
        const at = valueStart + raw.indexOf(raw.trim()) + 1;
        if (hasWords(inner)) out.push({ start: at, end: at + inner.length, text: inner.replace(/\\"/g, '"'), kind: FIELD_KIND[key] ?? key, place: "quoted-field" });
      } else if (hasWords(raw) && !/^[[{]/.test(raw.trim())) {
        const value = raw.replace(/\s+$/, "");
        out.push({ start: valueStart, end: valueStart + value.length, text: value, kind: FIELD_KIND[key] ?? key, place: "field" });
      }
    }
  }

  // The body: tags, comments and template tags are markup; what's between them is text.
  const token = /<!--[\s\S]*?-->|<\/?([a-zA-Z][\w-]*)\b[^>]*>|\{\{\{?[\s\S]*?\}?\}\}/g;
  token.lastIndex = bodyStart;
  const open: string[] = [];
  let skipping: string | null = null;
  let last = bodyStart;
  const text = (from: number, to: number) => {
    if (skipping || to <= from) return;
    const raw = file.slice(from, to);
    const lead = raw.length - raw.trimStart().length;
    const trimmed = raw.trim();
    // Markdown in a page (headings, lists) keeps its marks: only the words are offered.
    const mark = /^(#{1,6}\s+|[-*+]\s+|\d+\.\s+|>\s+)/.exec(trimmed)?.[0].length ?? 0;
    const words = trimmed.slice(mark);
    if (!hasWords(words)) return;
    const at = from + lead + mark;
    out.push({ start: at, end: at + words.length, text: decode(words), kind: kindOf(open.at(-1)), place: "body" });
  };
  for (let m = token.exec(file); m; m = token.exec(file)) {
    text(last, m.index);
    last = m.index + m[0].length;
    const tag = m[1]?.toLowerCase();
    if (!tag) continue;
    const closing = m[0][1] === "/";
    if (skipping) {
      if (closing && tag === skipping) skipping = null;
      continue;
    }
    if (closing) {
      const at = open.lastIndexOf(tag);
      if (at !== -1) open.length = at;
      continue;
    }
    // The attributes people read.
    const attr = /\s(alt|title|aria-label|placeholder)=(["'])(.*?)\2/gi;
    for (let a = attr.exec(m[0]); a; a = attr.exec(m[0])) {
      if (!hasWords(a[3]) || a[3].includes("{{")) continue;
      const at = m.index + a.index + a[0].indexOf(a[2]) + 1;
      out.push({ start: at, end: at + a[3].length, text: decode(a[3]), kind: ATTRIBUTES[a[1].toLowerCase()], place: "attribute" });
    }
    if (SKIP_ELEMENTS.test(tag)) {
      if (!m[0].endsWith("/>")) skipping = tag;
    } else if (!/^(br|hr|img|input|meta|link|source|wbr)$/.test(tag) && !m[0].endsWith("/>")) {
      open.push(tag);
    }
  }
  text(last, file.length);
  return out;
}

function kindOf(tag: string | undefined) {
  if (!tag) return "text";
  if (/^h[1-6]$/.test(tag)) return tag === "h1" ? "main heading" : "heading";
  return ({ p: "paragraph", a: "link", button: "button", li: "list item", label: "form label", figcaption: "caption", blockquote: "quote", td: "table", th: "table" } as Record<string, string>)[tag] ?? "text";
}

/** `file` with each text replaced by `values[i]` (same order as textsOf), escaped for where it sits. */
export function withTexts(file: string, texts: PageText[], values: string[]): string {
  let out = file;
  for (let i = texts.length - 1; i >= 0; i--) {
    const t = texts[i];
    const value = values[i] ?? t.text;
    if (value === t.text) continue;
    const clean = noTemplate(value.replace(/\r?\n/g, " "));
    const written =
      t.place === "attribute" ? encodeAttribute(clean)
      : t.place === "body" ? encodeText(clean)
      : t.place === "quoted-field" ? clean.replace(/"/g, '\\"')
      // An unquoted frontmatter value that would read as something else gets quotes.
      : /^[\s"'[{>|*&!%@`#-]|: | #/.test(clean) ? `"${clean.replace(/"/g, '\\"')}"`
      : clean;
    out = out.slice(0, t.start) + written + out.slice(t.end);
  }
  return out;
}

/**
 * The page's texts paired with its translation's: [{ original, translated }] by position. Null when
 * the translation no longer has the page's shape (texts added or removed by hand), so it can only
 * be edited as a whole file.
 */
export function pairTexts(original: string, translation: string) {
  const a = textsOf(original);
  const b = textsOf(translation);
  const where = (t: PageText) => (t.place === "quoted-field" ? "field" : t.place);
  if (a.length !== b.length || a.some((t, i) => where(t) !== where(b[i]))) return null;
  return a.map((t, i) => ({ kind: t.kind, original: t.text, translated: b[i].text }));
}
