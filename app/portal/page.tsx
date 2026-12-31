import { redirect } from "next/navigation";

import { submitOrder } from "@/app/portal/actions";
import { field, Label, Shell, small, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { catalogFor } from "@/lib/portal/catalog";
import { get } from "@/lib/portal/db";
import { tiers, usd } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function PortalHome() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser();
  if (user.role === "editor" || user.role === "manager") redirect("/admin");
  if (user.role !== "customer") redirect("/portal/orders");
  const rows = await catalogFor(user);
  const version = (await get<{ value: string }>("select value from settings where key = 'price_version'"))?.value ?? "Retail prices of December 14, 2026; fabricator net of December 10, 2026";
  const today = new Date().toISOString().slice(0, 10);

  return (
    <Shell title="Order slabs" user={user}>
      <p className="mb-6 max-w-[75ch] text-[15px] leading-[1.7] text-sage">
        Your {tiers[user.tier].label} price per 63″ × 126″ × 12 mm slab, material only. Tax, delivery, fabrication and installation are not included. {version}.
      </p>
      <form action={submitOrder} className="space-y-10">
        <Table head={["Design / finish", "Article", user.tier === "retail" ? "MSRP" : "Your price", "Available", "Quantity"]}>
          {rows.map((r) => (
            <tr key={r.article}>
              <td className="text-ink">{r.name} <span className="text-sage">· {r.finish}</span></td>
              <td className="tabular-nums text-sage">{r.article}</td>
              <td className="tabular-nums">
                {r.price === null ? "Ask us" : usd(r.price)}
                {r.exception && <span className="ml-2 text-[11px] uppercase text-forest">agreed price</span>}
              </td>
              <td className={r.available ? "" : "text-sage"}>{r.available || "None"}</td>
              <td>
                <input type="number" name={`qty_${r.article}`} min={0} max={r.available} step={1} disabled={!r.available || r.price === null} aria-label={`Quantity of ${r.name} ${r.finish}`} className={`${small} w-20`} />
              </td>
            </tr>
          ))}
        </Table>

        <div className="grid max-w-[860px] gap-5 sm:grid-cols-2">
          <Label text="Your purchase order number *"><input name="po" required maxLength={60} className={field} /></Label>
          <Label text="Delivery or pickup *">
            <select name="method" className={field}>
              <option value="delivery">Delivery</option>
              <option value="pickup">Warehouse pickup</option>
            </select>
          </Label>
          <Label text="Requested date *"><input type="date" name="requested_date" required min={today} className={field} /></Label>
          <Label text="Delivery address (for delivery)"><input name="address" maxLength={300} autoComplete="street-address" className={field} /></Label>
          <Label text="Referrer and project (if any)"><input name="referral" maxLength={200} className={field} /></Label>
          <Label text="Notes"><input name="notes" maxLength={1000} className={field} /></Label>
        </div>
        <Button type="submit" size="lg">Submit purchase order</Button>
        <p className="text-[13px] text-sage">No online payment. Slabs are reserved when you submit; we confirm the order and date.</p>
      </form>
    </Shell>
  );
}
