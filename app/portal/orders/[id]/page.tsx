import { notFound } from "next/navigation";

import { changeOrder } from "@/app/portal/actions";
import { Badge, Shell, small, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { articleNames } from "@/lib/portal/catalog";
import { all, get } from "@/lib/portal/db";
import { orderTotal, type Order } from "@/lib/portal/orders";
import { nextStatus, orderStatus, usd, type OrderStatus } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("customer", "warehouse", "manager");
  const o = await get<Order & { name: string; company: string; email: string }>(
    "select o.*, u.name, u.company, u.email from orders o join users u on u.id = o.user_id where o.id = ?",
    Number((await params).id) || 0,
  );
  // Customers only ever see their own orders.
  if (!o || (user.role === "customer" && o.user_id !== user.id)) notFound();
  const articleName = await articleNames();
  const total = await orderTotal(o.id);
  const lines = await all<{ article: string; qty: number; unit_price: number }>("select * from order_lines where order_id = ?", o.id);
  const events = await all<{ id: number; status: OrderStatus; note: string; at: string }>("select id, status, note, at from order_events where order_id = ? order by id", o.id);
  const money = user.role !== "warehouse";
  const moves = nextStatus[o.status].filter((s) =>
    user.role === "manager" ? true : user.role === "warehouse" ? s !== "confirmed" && s !== "cancelled" : s === "cancelled" && o.status === "submitted",
  );
  const facts = [
    ["Customer", `${o.company || o.name} (${o.email})`],
    ["Purchase order", o.po],
    [o.method === "delivery" ? "Delivery to" : "Fulfilment", o.method === "delivery" ? o.address : "Warehouse pickup"],
    ["Requested date", o.requested_date],
    ["Confirmed date", o.confirmed_date || "Not yet confirmed"],
    ["Referrer and project", o.referral || "None"],
    ["Notes", o.notes || "None"],
  ];

  return (
    <Shell title={`Order WEB-${o.id}`} user={user}>
      <p className="mb-8"><Badge status={o.status} /></p>
      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0 space-y-8">
          <Table head={["Design / finish", "Slabs", ...(money ? ["Price each", "Amount"] : [])]}>
            {lines.map((l) => (
              <tr key={l.article}>
                <td>{articleName(l.article)} <span className="text-sage">· {l.article}</span></td>
                <td>{l.qty}</td>
                {money && <><td className="tabular-nums">{usd(l.unit_price)}</td><td className="tabular-nums">{usd(l.unit_price * l.qty)}</td></>}
              </tr>
            ))}
          </Table>
          {money && <p className="text-right font-serif text-[28px]">Material total {usd(total)}</p>}
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[200px_1fr]">
                <dt className="eyebrow text-sage">{k}</dt>
                <dd className="text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 space-y-8">
          <div>
            <h2 className="mb-4 font-serif text-[28px]">Tracking</h2>
            <ol className="space-y-4 border-l border-champagne pl-5">
              {events.map((e) => (
                <li key={e.id}>
                  <p className="text-ink">{orderStatus[e.status]}</p>
                  <p className="text-[13px] text-sage">{e.at} UTC{e.note && ` · ${e.note}`}</p>
                </li>
              ))}
            </ol>
          </div>
          {moves.length > 0 && (
            <div className="space-y-4">
              {moves.map((to) => (
                <form key={to} action={changeOrder} className="flex flex-wrap items-center gap-2">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="to" value={to} />
                  {user.role !== "customer" && (to === "confirmed" || to === "ready") && (
                    <input type="date" name="date" aria-label="Confirmed date" defaultValue={o.confirmed_date || o.requested_date} className={small} />
                  )}
                  {user.role !== "customer" && <input name="note" placeholder="Note (optional)" aria-label="Note" className={small} />}
                  <Button type="submit" variant={to === "cancelled" ? "outline" : "default"}>
                    {to === "cancelled" ? "Cancel order" : `Mark ${orderStatus[to].toLowerCase()}`}
                  </Button>
                </form>
              ))}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
