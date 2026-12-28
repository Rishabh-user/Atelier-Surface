/**
 * Trade portal setup. Needs Node 22.18 or newer.
 *   node scripts/portal.mjs prices data/price-list.csv     load MSRP and net prices (article,msrp,net)
 *   node scripts/portal.mjs manager <email> "<name>"       first manager; prints a one-time setup link
 *   node scripts/portal.mjs demo                           demo accounts for every tier, with demo stock
 */
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

import { db, run, transaction } from "../lib/portal/db.ts";
import { hashPassword, newToken, tokenHash } from "../lib/portal/password.ts";

const [command, a, b] = process.argv.slice(2);
db();

const upsertUser = (email, name, company, role, tier, hash) =>
  Number(
    db()
      .prepare(
        `insert into users (email, name, company, role, tier, status, password_hash) values (?, ?, ?, ?, ?, 'active', ?)
         on conflict (email) do update set name = excluded.name, company = excluded.company, role = excluded.role, tier = excluded.tier,
         status = 'active', password_hash = excluded.password_hash returning id`,
      )
      .get(email, name, company, role, tier, hash).id,
  );

if (command === "prices" && a) {
  const rows = readFileSync(a, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(","));
  transaction(() => {
    for (const [article, msrp, net] of rows) {
      if (!article || !(Number(msrp) > 0) || !(Number(net) > 0)) throw new Error(`Bad row: ${article},${msrp},${net}`);
      run("insert or replace into prices (article, msrp, net) values (?, ?, ?)", article, Math.round(msrp * 100), Math.round(net * 100));
    }
  });
  console.log(`Loaded ${rows.length} prices.`);
} else if (command === "manager" && a && b) {
  const id = upsertUser(a.toLowerCase(), b, "Atelier Surfaces", "manager", "retail", null);
  const token = newToken();
  run("insert into password_tokens (token_hash, user_id, expires_at) values (?, ?, ?)", tokenHash(token), id, Date.now() + 48 * 3_600_000);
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
    upsertUser(email, name, company, role, tier, hashPassword(password));
    lines.push(`${email}\t${password}\t${role === "customer" ? tier : role}`);
  }
  for (const { article } of db().prepare("select article from prices").all()) {
    run("insert or ignore into stock (article, on_hand) values (?, 12)", article);
    run("insert or ignore into qb_items (article, item) values (?, ?)", article, `FLORIM-${article}`);
  }
  writeFileSync("data/demo-accounts.txt", lines.join("\n") + "\n");
  console.log("Demo accounts written to data/demo-accounts.txt. Stock (12 each) and QuickBooks item names are made up for the demo.");
} else {
  console.log("Usage: prices <csv> | manager <email> <name> | demo");
  process.exit(1);
}
