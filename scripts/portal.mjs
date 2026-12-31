/**
 * Trade portal setup. Needs Node 22.18 or newer. Writes to Turso when
 * TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are in .env.local, else to the local file.
 *   node scripts/portal.mjs prices data/price-list.csv     load MSRP and net prices (article,msrp,net)
 *   node scripts/portal.mjs manager <email> "<name>"       first manager; prints a one-time setup link
 *   node scripts/portal.mjs editor <email> "<name>"        content editor for /admin; prints a setup link
 *   node scripts/portal.mjs demo                           demo accounts for every tier, with demo stock
 */
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { hashPassword, newToken, tokenHash } from "../lib/portal/password.ts";

// Read the database settings before the database module does.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { all, get, run, transaction, usingTurso } = await import("../lib/db.ts");

const [command, a, b] = process.argv.slice(2);
if (command === "demo" && usingTurso) {
  console.log("Demo accounts are for local testing only; they are not written to Turso.");
  process.exit(1);
}

const upsertUser = async (email, name, company, role, tier, hash) =>
  (
    await get(
      `insert into users (email, name, company, role, tier, status, password_hash) values (?, ?, ?, ?, ?, 'active', ?)
       on conflict (email) do update set name = excluded.name, company = excluded.company, role = excluded.role, tier = excluded.tier,
       status = 'active', password_hash = excluded.password_hash returning id`,
      email, name, company, role, tier, hash,
    )
  ).id;

if (command === "prices" && a) {
  const rows = readFileSync(a, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(","));
  await transaction(async ({ run }) => {
    for (const [article, msrp, net] of rows) {
      if (!article || !(Number(msrp) > 0) || !(Number(net) > 0)) throw new Error(`Bad row: ${article},${msrp},${net}`);
      await run("insert or replace into prices (article, msrp, net) values (?, ?, ?)", article, Math.round(msrp * 100), Math.round(net * 100));
    }
  });
  console.log(`Loaded ${rows.length} prices.`);
} else if ((command === "manager" || command === "editor") && a && b) {
  const id = await upsertUser(a.toLowerCase(), b, "Atelier Surfaces", command, "retail", null);
  const token = newToken();
  await run("insert into password_tokens (token_hash, user_id, expires_at) values (?, ?, ?)", tokenHash(token), id, Date.now() + 48 * 3_600_000);
  console.log(`Set the password within 48 hours: ${process.env.SITE_URL || "http://localhost:3000"}/portal/set-password?token=${token}`);
} else if (command === "demo") {
  const accounts = [
    ["retail@demo.test", "Riley Retail", "Homeowner", "customer", "retail"],
    ["trade@demo.test", "Tara Trade", "Demo Design Studio", "customer", "trade"],
    ["preferred.trade@demo.test", "Priya Preferred", "Demo Architects", "customer", "preferred_trade"],
    ["fabricator@demo.test", "Frank Fabricator", "Demo Stone Shop", "customer", "fabricator"],
    ["preferred.fabricator@demo.test", "Paula Fabricator", "Demo Surfaces Co", "customer", "preferred_fabricator"],
    ["strategic@demo.test", "Sam Strategic", "Demo Distribution", "customer", "strategic"],
    ["manager@demo.test", "Morgan Manager", "Atelier Surfaces", "manager", "retail"],
    ["warehouse@demo.test", "Wes Warehouse", "Atelier Surfaces", "warehouse", "retail"],
  ];
  const lines = ["DEMO ACCOUNTS (local testing only; do not share or deploy)", ""];
  for (const [email, name, company, role, tier] of accounts) {
    const password = randomBytes(9).toString("base64url");
    await upsertUser(email, name, company, role, tier, hashPassword(password));
    lines.push(`${email}\t${password}\t${role === "customer" ? tier : role}`);
  }
  for (const { article } of await all("select article from prices")) {
    await run("insert or ignore into stock (article, on_hand) values (?, 12)", article);
    await run("insert or ignore into qb_items (article, item) values (?, ?)", article, `FLORIM-${article}`);
  }
  writeFileSync("data/demo-accounts.txt", lines.join("\n") + "\n");
  console.log("Demo accounts written to data/demo-accounts.txt. Stock (12 each) and QuickBooks item names are made up for the demo.");
} else {
  console.log("Usage: prices <csv> | manager <email> <name> | editor <email> <name> | demo");
  process.exit(1);
}
