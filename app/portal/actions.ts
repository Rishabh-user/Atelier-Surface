"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getPriceItems } from "@/lib/cms/data";
import { portalEnabled, requireUser, sendMail, sendPasswordLink, signIn, signOut } from "@/lib/portal/auth";
import { get, run, transaction } from "@/lib/portal/db";
import { done } from "@/lib/portal/flash";
import { moveOrder, placeOrder } from "@/lib/portal/orders";
import { hashPassword, MIN_PASSWORD, tokenHash } from "@/lib/portal/password";
import { isTier, nextStatus, roles, type OrderStatus, type Role } from "@/lib/portal/tiers";

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (f: FormData, k: string) => (/^-?\d{1,6}$/.test(str(f, k)) ? Number(str(f, k)) : NaN);
const isArticle = async (a: string) => (await getPriceItems()).some((p) => p.article === a);
const isEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ---------- sign in and passwords ---------- */

export async function login(f: FormData) {
  if (!portalEnabled) redirect("/portal/login");
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const result = await signIn(str(f, "email", 200).toLowerCase(), String(f.get("password") ?? "").slice(0, 200), ip);
  if (result === "locked") await done("/portal/login", "Too many attempts. Try again in 15 minutes.", true);
  if (result === "invalid") await done("/portal/login", "That email and password do not match an active account.", true);
  redirect("/portal");
}

export async function logout() {
  await signOut();
  redirect("/portal/login");
}

export async function forgot(f: FormData) {
  if (!portalEnabled) redirect("/portal/login");
  const email = str(f, "email", 200).toLowerCase();
  const key = `reset|${email}`;
  const recent = (await get<{ n: number }>("select count(*) n from login_failures where key = ? and at > ?", key, Date.now() - 15 * 60_000))!.n;
  if (recent < 3) {
    await run("insert into login_failures (key, at) values (?, ?)", key, Date.now());
    const u = await get<{ id: number }>("select id from users where email = ? and status = 'active'", email);
    if (u) await sendPasswordLink(u.id);
  }
  // Same answer either way, so this form cannot be used to find accounts.
  await done("/portal/forgot", "If there is an active account for that email, a link is on its way.");
}

export async function setPassword(f: FormData) {
  if (!portalEnabled) redirect("/portal/login");
  const token = str(f, "token", 100);
  const password = String(f.get("password") ?? "");
  const back = `/portal/set-password?token=${encodeURIComponent(token)}`;
  if (password.length < MIN_PASSWORD || password.length > 200) await done(back, `Use at least ${MIN_PASSWORD} characters.`, true);
  if (password !== String(f.get("repeat") ?? "")) await done(back, "The two passwords are different.", true);
  const row = await get<{ user_id: number }>("select user_id from password_tokens where token_hash = ? and expires_at > ?", tokenHash(token), Date.now());
  if (!row) await done("/portal/forgot", "That link has expired. Ask for a new one.", true);
  await transaction(async ({ run }) => {
    await run("update users set password_hash = ? where id = ?", hashPassword(password), row!.user_id);
    await run("delete from password_tokens where user_id = ?", row!.user_id);
    await run("delete from sessions where user_id = ?", row!.user_id);
  });
  await done("/portal/login", "Password saved. Sign in with it now.");
}

/* ---------- orders ---------- */

export async function submitOrder(f: FormData) {
  const user = await requireUser("customer");
  const po = str(f, "po", 60);
  const method = str(f, "method") === "pickup" ? "pickup" : "delivery";
  const requested_date = str(f, "requested_date", 10);
  const address = str(f, "address", 300);
  if (!po) await done("/portal", "Enter your purchase order number.", true);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(requested_date) || requested_date < new Date().toISOString().slice(0, 10))
    await done("/portal", "Choose a delivery or pickup date from today onwards.", true);
  if (method === "delivery" && !address) await done("/portal", "Enter the delivery address.", true);
  const lines = (await getPriceItems()).map((p) => ({ article: p.article, qty: int(f, `qty_${p.article}`) })).filter((l) => l.qty > 0 && l.qty <= 500);

  let id = 0;
  let problem = "";
  try {
    id = await placeOrder(user, { po, method, requested_date, address, notes: str(f, "notes", 1000), referral: str(f, "referral", 200), lines });
  } catch (e) {
    problem = e instanceof Error ? e.message : "The order could not be saved.";
  }
  if (problem) await done("/portal", problem, true);
  await sendMail(user.email, `Order WEB-${id} received`, `We received purchase order ${po}. We will confirm availability and your date.`);
  await done(`/portal/orders/${id}`, "Order submitted. The slabs are reserved while we confirm it.");
}

export async function changeOrder(f: FormData) {
  const user = await requireUser("customer", "warehouse", "manager");
  const id = int(f, "id");
  const to = str(f, "to") as OrderStatus;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(f, "date")) ? str(f, "date") : "";
  let problem = "";
  try {
    if (!(to in nextStatus)) throw new Error("Unknown status.");
    await moveOrder(id, to, user, str(f, "note", 300), user.role === "customer" ? "" : date);
  } catch (e) {
    problem = e instanceof Error ? e.message : "The order could not be changed.";
  }
  if (problem) await done(`/portal/orders/${id}`, problem, true);
  const owner = (await get<{ email: string }>("select u.email from orders o join users u on u.id = o.user_id where o.id = ?", id))!;
  await sendMail(owner.email, `Order WEB-${id}: ${to}`, `Your order WEB-${id} is now: ${to}.`);
  await done(`/portal/orders/${id}`, "Order updated.");
}

/* ---------- back office (managers) ---------- */

function accountFields(f: FormData) {
  const role = str(f, "role") as Role;
  const tier = str(f, "tier");
  return { name: str(f, "name", 120), company: str(f, "company", 160), role: role in roles ? role : "customer", tier: isTier(tier) ? tier : "retail" };
}

export async function createAccount(f: FormData) {
  await requireUser("manager");
  const email = str(f, "email", 200).toLowerCase();
  const a = accountFields(f);
  if (!isEmail(email) || !a.name) await done("/portal/admin", "Enter a name and a valid email.", true);
  if (await get("select id from users where email = ?", email)) await done("/portal/admin", "An account with that email already exists.", true);
  const id = (await run("insert into users (email, name, company, role, tier, status) values (?, ?, ?, ?, ?, 'active')", email, a.name, a.company, a.role, a.tier)).lastInsertRowid;
  await sendPasswordLink(id);
  await done(`/portal/admin/accounts/${id}`, "Account created and a password link issued.");
}

export async function updateAccount(f: FormData) {
  const me = await requireUser("manager");
  const id = int(f, "id");
  const a = accountFields(f);
  const status = ["pending", "active", "disabled"].includes(str(f, "status")) ? str(f, "status") : "pending";
  const back = `/portal/admin/accounts/${id}`;
  const before = await get<{ status: string; password_hash: string | null }>("select status, password_hash from users where id = ?", id);
  if (!before || !a.name) await done("/portal/admin", "Account not found, or the name is empty.", true);
  if (id === me.id && (a.role !== "manager" || status !== "active")) await done(back, "You cannot remove your own manager access.", true);
  await run("update users set name = ?, company = ?, role = ?, tier = ?, status = ? where id = ?", a.name, a.company, a.role, a.tier, status, id);
  if (status !== "active") await run("delete from sessions where user_id = ?", id);
  if (status === "active" && before!.status !== "active" && !before!.password_hash) await sendPasswordLink(id);
  await done(back, "Saved.");
}

export async function issueLink(f: FormData) {
  await requireUser("manager");
  const id = int(f, "id");
  await sendPasswordLink(id);
  await done(`/portal/admin/accounts/${id}`, "New password link issued.");
}

export async function setException(f: FormData) {
  await requireUser("manager");
  const id = int(f, "id");
  const article = str(f, "article");
  const back = `/portal/admin/accounts/${id}`;
  if (!(await isArticle(article))) await done(back, "Choose a design.", true);
  if (str(f, "remove")) await run("delete from price_exceptions where user_id = ? and article = ?", id, article);
  else {
    const price = Number(str(f, "price"));
    if (!(price > 0 && price < 100_000)) await done(back, "Enter a price in dollars.", true);
    await run("insert or replace into price_exceptions (user_id, article, price, note) values (?, ?, ?, ?)", id, article, Math.round(price * 100), str(f, "note", 200));
  }
  await done(back, "Pricing exception updated.");
}

export async function adjustStock(f: FormData) {
  const user = await requireUser("manager", "warehouse");
  const article = str(f, "article");
  const change = int(f, "change");
  const reason = str(f, "reason", 200);
  const back = "/portal/admin/inventory";
  if (!(await isArticle(article)) || !change || !reason) await done(back, "Choose a design, a quantity change and a reason.", true);
  let ok = true;
  await transaction(async ({ run }) => {
    await run("insert or ignore into stock (article) values (?)", article);
    ok = Boolean((await run("update stock set on_hand = on_hand + ? where article = ? and on_hand + ? >= reserved", change, article, change)).changes);
    if (ok) await run("insert into stock_log (article, change, reason, user_id) values (?, ?, ?, ?)", article, change, reason, user.id);
  });
  await done(back, ok ? "Stock updated." : "Stock cannot go below what is already reserved.", !ok);
}

/** Replaces prices from pasted or uploaded CSV. All rows must be valid or nothing changes. */
async function csvText(f: FormData) {
  const file = f.get("file");
  return file instanceof File && file.size && file.size < 200_000 ? await file.text() : str(f, "csv", 50_000);
}
const csvRows = (text: string) => text.trim().split(/\r?\n/).map((l) => l.split(",").map((c) => c.trim())).filter((r) => /^\d/.test(r[0] ?? ""));

export async function importPrices(f: FormData) {
  await requireUser("manager");
  const rows = csvRows(await csvText(f));
  const known = new Set((await getPriceItems()).map((p) => p.article));
  const bad = rows.find(([a, msrp, net]) => !known.has(a) || !(Number(msrp) > 0) || !(Number(net) > 0) || Number(net) > Number(msrp));
  if (!rows.length || bad) await done("/portal/admin/pricing", bad ? `Row not accepted: ${bad.join(",")}. Nothing was changed.` : "No price rows found.", true);
  const version = str(f, "version", 60) || `Imported ${new Date().toISOString().slice(0, 10)}`;
  await transaction(async ({ run }) => {
    for (const [a, msrp, net] of rows) await run("insert or replace into prices (article, msrp, net) values (?, ?, ?)", a, Math.round(Number(msrp) * 100), Math.round(Number(net) * 100));
    await run("insert or replace into settings (key, value) values ('price_version', ?)", version);
  });
  await done("/portal/admin/pricing", `${rows.length} prices updated.`);
}

export async function importQbItems(f: FormData) {
  await requireUser("manager");
  const known = new Set((await getPriceItems()).map((p) => p.article));
  const rows = csvRows(await csvText(f)).filter(([a, item]) => known.has(a) && item);
  if (!rows.length) await done("/portal/admin/quickbooks", "No rows of article,item found.", true);
  await transaction(async ({ run }) => {
    for (const [a, item] of rows) await run("insert or replace into qb_items (article, item) values (?, ?)", a, item.slice(0, 100));
  });
  await done("/portal/admin/quickbooks", `${rows.length} items matched.`);
}
