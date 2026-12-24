/**
 * Receives the website forms. Spam protection: same-origin check, honeypot
 * field, minimum fill time, size limits and a per-address rate limit.
 * The rate limit is in memory, so it is per server instance only.
 */
type Lead = { subject: string; body: string; email: string; name: string; website?: string; elapsed?: number };

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

function rateLimited(key: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply(403, "forbidden");

  const raw = await request.text();
  if (raw.length > 12_000) return reply(413, "too_large");

  let lead: Lead;
  try {
    lead = JSON.parse(raw) as Lead;
  } catch {
    return reply(400, "invalid");
  }
  const { subject, body, email, name, website, elapsed } = lead ?? {};
  if (![subject, body, email, name].every((v) => typeof v === "string" && v.trim())) return reply(400, "invalid");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length > 200) return reply(400, "invalid");

  // Bots fill the hidden field or submit instantly: accept and drop.
  if (website || (typeof elapsed === "number" && elapsed < 2500)) return reply(200);

  const { RESEND_API_KEY, LEAD_TO, LEAD_FROM, LEAD_WEBHOOK_URL } = process.env;
  const useResend = RESEND_API_KEY && LEAD_TO && LEAD_FROM;
  if (!useResend && !LEAD_WEBHOOK_URL) return reply(503, "not_configured");

  if (rateLimited(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown")) return reply(429, "rate_limited");

  try {
    const res = useResend
      ? await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
          body: JSON.stringify({ from: LEAD_FROM, to: LEAD_TO.split(","), reply_to: email, subject, text: body }),
        })
      : await fetch(LEAD_WEBHOOK_URL!, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ name, email, subject, message: body }),
        });
    return res.ok ? reply(200) : reply(502, "delivery_failed");
  } catch {
    return reply(502, "delivery_failed");
  }
}
