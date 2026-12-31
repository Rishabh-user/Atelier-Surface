/**
 * The admin form is drawn from the shape of the content itself. A "template" is
 * the union of every built-in entry of a collection; saved data is coerced to it,
 * so a form post can never add fields or change their type.
 */
export function union(a: unknown, b: unknown): unknown {
  if (a === undefined || a === null) return b;
  if (b === undefined || b === null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const item = [...a, ...b].reduce<unknown>(union, undefined);
    return item === undefined ? [] : [item];
  }
  if (typeof a === "object" && typeof b === "object" && !Array.isArray(b)) {
    const out: Record<string, unknown> = { ...(a as object) };
    for (const [k, v] of Object.entries(b as object)) out[k] = union(out[k], v);
    return out;
  }
  return a;
}

export const templateOf = (docs: unknown[]) => docs.reduce<unknown>(union, undefined);

/** An empty value of the same shape, for new entries and new list items. */
export function blank(t: unknown): unknown {
  if (Array.isArray(t)) return [];
  if (typeof t === "number") return 0;
  if (typeof t === "boolean") return false;
  if (t && typeof t === "object") return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, blank(v)]));
  return "";
}

const MAX_TEXT = 20_000;

export function coerce(t: unknown, value: unknown, key = ""): unknown {
  if (Array.isArray(t)) return Array.isArray(value) ? value.slice(0, 200).map((v) => coerce(t[0] ?? "", v, key)) : [];
  if (typeof t === "number") return Number.isFinite(Number(value)) ? Number(value) : 0;
  if (typeof t === "boolean") return Boolean(value);
  if (t && typeof t === "object") {
    const source = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(t)) if (k in source) out[k] = coerce(v, source[k], k);
    return out;
  }
  const text = String(value ?? "").replace(/\r\n/g, "\n").slice(0, MAX_TEXT);
  if (/href|src|image|path/i.test(key) && /^\s*(javascript|data|vbscript):/i.test(text)) throw new Error(`That link is not allowed: ${key}.`);
  return text;
}
