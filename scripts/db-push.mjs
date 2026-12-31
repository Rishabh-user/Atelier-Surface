/**
 * Copies this computer's database (data/portal.db) into Turso: saved content,
 * uploaded images, the price list and real accounts. Demo accounts, test orders
 * and made-up demo stock are left behind. Existing rows in Turso are kept.
 * Content not saved yet is filled in from the website's built-in copy.
 *
 *   npm run db:push
 */
import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { createClient } from "@libsql/client";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
  console.log("Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN to .env.local first.");
  process.exit(1);
}
const file = process.env.PORTAL_DB || "data/portal.db";
const local = createClient({ url: `file:${file}` });
// Creates the tables in Turso.
const { connect } = await import("../lib/db.ts");
const remote = await connect();

const tables = {
  content: "select * from content",
  media: "select * from media",
  prices: "select * from prices",
  settings: "select * from settings",
  users: "select email, name, company, role, tier, status, password_hash, created_at from users where email not like '%@demo.test'",
};

const have = new Set((await local.execute("select name from sqlite_master where type = 'table'")).rows.map((r) => r.name));
for (const [table, query] of Object.entries(tables)) {
  if (!have.has(table)) continue;
  const { columns, rows } = await local.execute(query);
  const sql = `insert or ignore into ${table} (${columns.join(", ")}) values (${columns.map(() => "?").join(", ")})`;
  let added = 0;
  for (let i = 0; i < rows.length; i += 20) {
    const results = await remote.batch(rows.slice(i, i + 20).map((row) => ({ sql, args: columns.map((_, k) => row[k]) })), "write");
    added += results.reduce((n, r) => n + r.rowsAffected, 0);
  }
  console.log(`${table}: ${added} added, ${rows.length - added} already there.`);
}

// The content modules use the app's "@/" paths and imports without ".ts".
registerHooks({
  resolve(specifier, context, next) {
    const local = specifier.startsWith("@/") || (specifier.startsWith(".") && context.parentURL?.startsWith("file:") && !context.parentURL.includes("node_modules"));
    if (!local) return next(specifier, context);
    const url = specifier.startsWith("@/") ? pathToFileURL(`${process.cwd()}/${specifier.slice(2)}`) : new URL(specifier, context.parentURL);
    for (const end of ["", ".ts", "/index.ts"]) {
      const candidate = new URL(url.href + end);
      if (existsSync(candidate) && statSync(candidate).isFile()) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
});
const { defaults } = await import("../lib/cms/defaults.ts");
const { seed } = await import("../lib/cms/store.ts");
for (const collection of Object.keys(defaults)) await seed(collection);
const stored = await remote.execute("select collection, count(*) n from content group by collection order by collection");
console.log("content in Turso:", stored.rows.map((r) => `${r.collection} ${r.n}`).join(", "));
