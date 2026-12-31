import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { siteUrl } from "@/content/site";
import { databaseAvailable, get, run } from "@/lib/portal/db";
import { newToken, tokenHash, verifyPassword } from "@/lib/portal/password";
import type { Role, Tier } from "@/lib/portal/tiers";

/** On Vercel the portal needs Turso: the servers there have no persistent disk. */
export const portalEnabled = databaseAvailable;

export type User = { id: number; email: string; name: string; company: string; role: Role; tier: Tier; status: string };

const COOKIE = "as_session";
const SESSION_HOURS = 8;

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !portalEnabled) return null;
  await connection(); // the session expiry is checked against the current time
  return (
    (await get<User>(
      `select u.id, u.email, u.name, u.company, u.role, u.tier, u.status from sessions s join users u on u.id = s.user_id
       where s.token_hash = ? and s.expires_at > ? and u.status = 'active'`,
      tokenHash(token),
      Date.now(),
    )) ?? null
  );
}

/** Call at the top of every protected page and server action. */
export async function requireUser(...allowed: Role[]): Promise<User> {
  const user = await currentUser();
  if (!user) redirect("/portal/login");
  if (allowed.length && !allowed.includes(user.role)) redirect("/portal");
  return user;
}

export async function signIn(email: string, password: string, ip: string): Promise<"ok" | "invalid" | "locked"> {
  const since = Date.now() - 15 * 60_000;
  const key = `${email}|${ip}`;
  await run("delete from login_failures where at < ?", since);
  if ((await get<{ n: number }>("select count(*) n from login_failures where key = ?", key))!.n >= 5) return "locked";
  const u = await get<{ id: number; password_hash: string | null; status: string }>("select id, password_hash, status from users where email = ?", email);
  if (!verifyPassword(password, u?.password_hash) || u?.status !== "active") {
    await run("insert into login_failures (key, at) values (?, ?)", key, Date.now());
    return "invalid";
  }
  const token = newToken();
  const expires = Date.now() + SESSION_HOURS * 3_600_000;
  await run("delete from sessions where expires_at < ?", Date.now());
  await run("insert into sessions (token_hash, user_id, expires_at) values (?, ?, ?)", tokenHash(token), u.id, expires);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
  return "ok";
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await run("delete from sessions where token_hash = ?", tokenHash(token));
  jar.delete(COOKIE);
}

/** Emails through Resend when configured; otherwise a manager passes the message on from the back office. */
export async function sendMail(recipient: string, subject: string, body: string) {
  const { RESEND_API_KEY, LEAD_FROM } = process.env;
  let sent = false;
  if (RESEND_API_KEY && LEAD_FROM) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ from: LEAD_FROM, to: [recipient], subject, text: body }),
      });
      sent = res.ok;
    } catch {}
  }
  // A delivered message is not kept: it may hold a password link.
  await run("insert into outbox (recipient, subject, body, sent) values (?, ?, ?, ?)", recipient, subject, sent ? "(delivered by email)" : body, sent ? 1 : 0);
}

/** One-time link, valid 48 hours, to set or reset a password. */
export async function sendPasswordLink(userId: number) {
  const u = await get<{ email: string; name: string }>("select email, name from users where id = ?", userId);
  if (!u) return;
  const token = newToken();
  await run("delete from password_tokens where user_id = ?", userId);
  await run("insert into password_tokens (token_hash, user_id, expires_at) values (?, ?, ?)", tokenHash(token), userId, Date.now() + 48 * 3_600_000);
  const base = process.env.SITE_URL ? siteUrl : "http://localhost:3000";
  await sendMail(u.email, "Set your Atelier Surfaces password", `Hello ${u.name},\n\nSet your password here (valid for 48 hours):\n${base}/portal/set-password?token=${token}\n`);
}
