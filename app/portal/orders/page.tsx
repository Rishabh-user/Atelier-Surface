import Link from "next/link";

import { Badge, Shell, Table, Unavailable } from "@/app/portal/ui";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { all } from "@/lib/portal/db";
import type { Order } from "@/lib/portal/orders";
import { usd } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function OrdersPage() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("customer", "warehouse", "manager");
  const mine = user.role === "customer";
  const rows = await all<Order & { company: string; name: string; total: number; slabs: number }>(
    `select o.*, u.company, u.name, sum(l.qty * l.unit_price) total, sum(l.qty) slabs from orders o
     join users u on u.id = o.user_id join order_lines l on l.order_id = o.id
     ${mine ? "where o.user_id = ?" : ""} group by o.id order by o.id desc`,
    ...(mine ? [user.id] : []),
  );
  const money = user.role !== "warehouse";
  return (
    <Shell title={mine ? "My orders" : "Orders"} user={user}>
      {rows.length === 0 ? (
        <p className="text-sage">No orders yet.</p>
      ) : (
        <Table head={["Order", ...(mine ? [] : ["Customer"]), "Your PO", "Slabs", ...(money ? ["Total"] : []), "Method", "Date", "Status"]}>
          {rows.map((o) => (
            <tr key={o.id}>
              <td><Link href={`/portal/orders/${o.id}`} className="text-link text-ink">WEB-{o.id}</Link></td>
              {!mine && <td>{o.company || o.name}</td>}
              <td>{o.po}</td>
              <td>{o.slabs}</td>
              {money && <td className="tabular-nums">{usd(o.total)}</td>}
              <td className="capitalize">{o.method}</td>
              <td>{o.confirmed_date || `${o.requested_date} (requested)`}</td>
              <td><Badge status={o.status} /></td>
            </tr>
          ))}
        </Table>
      )}
    </Shell>
  );
}
