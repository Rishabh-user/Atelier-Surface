/** Fills keys a stored document lacks (added to the site after it was saved) from the default. */
export function withDefaults<T>(base: T, saved: unknown): T {
  if (saved === undefined || saved === null) return base;
  if (Array.isArray(base) || typeof base !== "object" || base === null || typeof saved !== "object" || Array.isArray(saved)) return saved as T;
  const out: Record<string, unknown> = { ...(saved as Record<string, unknown>) };
  for (const [k, v] of Object.entries(base as Record<string, unknown>)) out[k] = withDefaults(v, out[k]);
  return out as T;
}
