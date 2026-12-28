/**
 * Trade portal storage: Node's built-in SQLite, one file under data/.
 * Needs a server with a persistent disk. Server code only.
 * Money is stored in cents.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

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
`;

const globalForDb = globalThis as unknown as { portalDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (!globalForDb.portalDb) {
    const file = process.env.PORTAL_DB || path.join(process.cwd(), "data", "portal.db");
    mkdirSync(path.dirname(file), { recursive: true });
    const d = new DatabaseSync(file);
    d.exec("pragma journal_mode = wal; pragma busy_timeout = 5000; pragma foreign_keys = on;");
    d.exec(schema);
    globalForDb.portalDb = d;
  }
  return globalForDb.portalDb;
}

/** Runs `fn` in one write transaction; any error rolls everything back. */
export function transaction<T>(fn: () => T): T {
  const d = db();
  d.exec("begin immediate");
  try {
    const result = fn();
    d.exec("commit");
    return result;
  } catch (e) {
    d.exec("rollback");
    throw e;
  }
}

export const all = <T>(sql: string, ...args: (string | number | null)[]) => db().prepare(sql).all(...args) as unknown as T[];
export const get = <T>(sql: string, ...args: (string | number | null)[]) => db().prepare(sql).get(...args) as unknown as T | undefined;
export const run = (sql: string, ...args: (string | number | null)[]) => db().prepare(sql).run(...args);
