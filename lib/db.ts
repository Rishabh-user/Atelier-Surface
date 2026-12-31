/**
 * The one database: page content, products, uploaded images and the trade portal.
 * Uses Turso when TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are set, otherwise a
 * local file under data/. Server code only. Money is stored in cents.
 * Kept free of "@/" imports so the scripts in scripts/ can load it.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createClient, type Client, type InValue, type ResultSet } from "@libsql/client";

const schema = `
create table if not exists users (
  id integer primary key, email text not null unique, name text not null, company text not null default '',
  role text not null default 'customer', tier text not null default 'retail',
  status text not null default 'pending', password_hash text, created_at text not null default (datetime('now')));
create table if not exists sessions (token_hash text primary key, user_id integer not null, expires_at integer not null);
create table if not exists password_tokens (token_hash text primary key, user_id integer not null, expires_at integer not null);
create table if not exists login_failures (key text not null, at integer not null);
create table if not exists prices (article text primary key, msrp integer not null, net integer not null);
create table if not exists price_exceptions (user_id integer not null, article text not null, price integer not null, note text not null default '', primary key (user_id, article));
create table if not exists stock (article text primary key, on_hand integer not null default 0 check (on_hand >= 0), reserved integer not null default 0 check (reserved >= 0));
create table if not exists stock_log (id integer primary key, article text not null, change integer not null, reason text not null, user_id integer, at text not null default (datetime('now')));
create table if not exists orders (
  id integer primary key, user_id integer not null, po text not null, method text not null, requested_date text not null,
  confirmed_date text not null default '', address text not null default '', notes text not null default '',
  referral text not null default '', tier text not null, status text not null default 'submitted',
  created_at text not null default (datetime('now')));
create table if not exists order_lines (order_id integer not null, article text not null, qty integer not null check (qty > 0), unit_price integer not null);
create table if not exists order_events (id integer primary key, order_id integer not null, status text not null, note text not null default '', user_id integer, at text not null default (datetime('now')));
create table if not exists qb_items (article text primary key, item text not null);
create table if not exists outbox (id integer primary key, recipient text not null, subject text not null, body text not null, sent integer not null default 0, at text not null default (datetime('now')));
create table if not exists settings (key text primary key, value text not null);
create table if not exists content (collection text not null, id text not null, position integer not null default 0, data text not null, updated_at text not null default (datetime('now')), updated_by text not null default '', primary key (collection, id));
create table if not exists media (id text primary key, name text not null, type text not null, size integer not null, bytes blob not null, created_at text not null default (datetime('now')));
`;

const remoteUrl = process.env.TURSO_DATABASE_URL;
export const usingTurso = Boolean(remoteUrl && process.env.TURSO_AUTH_TOKEN);
/** False only on a host without a writable disk and without Turso: the site then shows the built-in content. */
export const databaseAvailable = usingTurso || !process.env.VERCEL;

const globalForDb = globalThis as unknown as { atelierDb?: Promise<Client> };

async function open(): Promise<Client> {
  let client: Client;
  if (usingTurso) client = createClient({ url: remoteUrl!, authToken: process.env.TURSO_AUTH_TOKEN });
  else {
    const file = process.env.PORTAL_DB || path.join(process.cwd(), "data", "portal.db");
    mkdirSync(path.dirname(file), { recursive: true });
    client = createClient({ url: `file:${file.replace(/\\/g, "/")}` });
    await client.execute("pragma busy_timeout = 5000");
  }
  try {
    await client.executeMultiple(schema);
  } catch (e) {
    if (usingTurso && String(e).includes("401"))
      throw new Error("Turso rejected the token. Create a new token for this database and put it in TURSO_AUTH_TOKEN.", { cause: e });
    throw e;
  }
  return client;
}

export function connect(): Promise<Client> {
  globalForDb.atelierDb ??= open().catch((e) => {
    globalForDb.atelierDb = undefined;
    throw e;
  });
  return globalForDb.atelierDb;
}

// Plain objects, so rows can be cached and passed to client components.
const rows = <T>(r: ResultSet) => r.rows.map((row) => Object.fromEntries(r.columns.map((c, i) => [c, row[i]]))) as T[];
const result = (r: ResultSet) => ({ changes: r.rowsAffected, lastInsertRowid: Number(r.lastInsertRowid ?? 0) });

export type Queries = {
  all: <T>(sql: string, ...args: InValue[]) => Promise<T[]>;
  get: <T>(sql: string, ...args: InValue[]) => Promise<T | undefined>;
  run: (sql: string, ...args: InValue[]) => Promise<{ changes: number; lastInsertRowid: number }>;
};

const queries = (execute: (q: { sql: string; args: InValue[] }) => Promise<ResultSet>): Queries => ({
  all: async <T>(sql: string, ...args: InValue[]) => rows<T>(await execute({ sql, args })),
  get: async <T>(sql: string, ...args: InValue[]) => rows<T>(await execute({ sql, args }))[0],
  run: async (sql: string, ...args: InValue[]) => result(await execute({ sql, args })),
});

export const { all, get, run } = queries(async (q) => (await connect()).execute(q));

/** Runs `fn` in one write transaction; any error rolls everything back. */
export async function transaction<T>(fn: (tx: Queries) => Promise<T>): Promise<T> {
  const tx = await (await connect()).transaction("write");
  try {
    const value = await fn(queries((q) => tx.execute(q)));
    await tx.commit();
    return value;
  } finally {
    tx.close();
  }
}
