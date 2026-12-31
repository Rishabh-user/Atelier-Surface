import Link from "next/link";
import { connection } from "next/server";

import { importContent } from "@/app/admin/actions";
import { Badge, Table } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { collections } from "@/lib/cms/collections";
import { defaults, type Collection } from "@/lib/cms/defaults";
import { readCollection } from "@/lib/cms/store";
import { all, get, usingTurso } from "@/lib/db";
import { requireUser } from "@/lib/portal/auth";
import type { Order } from "@/lib/portal/orders";

const count = async (sql: string) => Number((await get<{ n: number }>(sql))?.n ?? 0);

/** Orders, applications, stock and unsent messages: managers only. */
async function Sales() {
  const [orders, applications, slabs, messages, recent] = await Promise.all([
    count("select count(*) n from orders where status = 'submitted'"),
    count("select count(*) n from users where status = 'pending'"),
    count("select coalesce(sum(on_hand - reserved), 0) n from stock"),
    count("select count(*) n from outbox where sent = 0"),
    all<Order & { company: string; name: string }>("select o.*, u.company, u.name from orders o join users u on u.id = o.user_id order by o.id desc limit 5"),
  ]);
  const stats: [string, number, string][] = [
    ["Orders to confirm", orders, "/portal/orders"],
    ["Applications waiting", applications, "/portal/admin"],
    ["Slabs available", slabs, "/portal/admin/inventory"],
    ["Messages to send", messages, "/portal/admin/outbox"],
  ];
  return (
    <>
      <ul className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, n, href]) => (
          <li key={label}>
            <Link href={href} className="block border border-line p-5 hover:border-forest hover:bg-ivory">
              <span className="eyebrow block text-sage">{label}</span>
              <span className="mt-3 block font-serif text-[40px] leading-none lining-nums">{n}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-3 font-serif text-[26px]">Recent orders</h2>
      <div className="mb-10">
        {recent.length === 0 ? (
          <p className="text-[15px] text-sage">No orders yet.</p>
        ) : (
          <Table head={["Order", "Customer", "Your PO", "Status"]}>
            {recent.map((o) => (
              <tr key={o.id}>
                <td><Link href={`/portal/orders/${o.id}`} className="text-link text-ink">WEB-{o.id}</Link></td>
                <td>{o.company || o.name}</td>
                <td>{o.po}</td>
                <td><Badge status={o.status} /></td>
              </tr>
            ))}
          </Table>
        )}
      </div>
    </>
  );
}

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function Dashboard() {
  await connection();
  const user = await requireUser("manager", "editor");
  const keys = Object.keys(defaults) as Collection[];
  const [counts, stored] = await Promise.all([
    Promise.all(keys.map(async (k) => (await readCollection(k)).length)),
    all<{ collection: string }>("select distinct collection from content"),
  ]);
  const have = new Set(stored.map((r) => r.collection));
  const missing = keys.some((k) => !have.has(k) && defaults[k].length > 0);
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h1 className="display-h2">Dashboard</h1>
        <p className="text-[14px] text-sage">
          Database: <strong className="font-medium text-ink">{usingTurso ? "Turso (live)" : "local file on this computer"}</strong>
        </p>
      </div>
      {missing && (
        <form action={importContent} className="mb-8 flex flex-wrap items-center gap-4 border-l-2 border-champagne bg-ivory p-5">
          <p className="max-w-[60ch] text-[15px]">Some content is still coming from the website&apos;s built-in copy. Import it so everything is stored in the database.</p>
          <Button type="submit">Import content</Button>
        </form>
      )}
      {user.role === "manager" && <Sales />}
      <h2 className="mb-3 font-serif text-[26px]">Website content</h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {keys.map((k, i) => (
          <li key={k}>
            <Link href={`/admin/${k}`} className="block h-full border border-line p-5 hover:border-forest hover:bg-ivory">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-[22px]">{collections[k].label}</span>
                <span className="font-serif text-[28px] leading-none text-forest lining-nums">{counts[i]}</span>
              </span>
              <span className="mt-2 block text-[13px] leading-[1.6] text-sage">{collections[k].help}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
