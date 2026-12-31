import { adjustStock } from "@/app/portal/actions";
import { field, Label, Shell, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { articleNames } from "@/lib/portal/catalog";
import { getPriceItems } from "@/lib/cms/data";
import { all } from "@/lib/portal/db";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function InventoryPage() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("manager", "warehouse");
  const [priceItems, articleName] = await Promise.all([getPriceItems(), articleNames()]);
  const stock = new Map((await all<{ article: string; on_hand: number; reserved: number }>("select * from stock")).map((s) => [s.article, s]));
  const log = await all<{ id: number; article: string; change: number; reason: string; at: string; name: string | null }>(
    "select l.*, u.name from stock_log l left join users u on u.id = l.user_id order by l.id desc limit 15",
  );
  return (
    <Shell title="Inventory" user={user}>
      <form action={adjustStock} className="mb-10 grid max-w-[900px] gap-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr_auto]">
        <Label text="Design / finish">
          <select name="article" className={field}>{priceItems.map((p) => <option key={p.article} value={p.article}>{articleName(p.article)}</option>)}</select>
        </Label>
        <Label text="Change (+ / −)"><input type="number" name="change" required className={field} /></Label>
        <Label text="Reason"><input name="reason" required placeholder="Container received, damage, count" className={field} /></Label>
        <div className="self-end"><Button type="submit" size="lg">Update</Button></div>
      </form>
      <Table head={["Design / finish", "Article", "On hand", "Reserved", "Available"]}>
        {priceItems.map((p) => {
          const s = stock.get(p.article) ?? { on_hand: 0, reserved: 0 };
          return (
            <tr key={p.article}>
              <td>{articleName(p.article)}</td>
              <td className="text-sage">{p.article}</td>
              <td>{s.on_hand}</td>
              <td>{s.reserved}</td>
              <td className="font-medium">{s.on_hand - s.reserved}</td>
            </tr>
          );
        })}
      </Table>
      {log.length > 0 && (
        <>
          <h2 className="mb-4 mt-12 font-serif text-[28px]">Recent stock changes</h2>
          <Table head={["When (UTC)", "Design / finish", "Change", "Reason", "By"]}>
            {log.map((l) => (
              <tr key={l.id}><td>{l.at}</td><td>{articleName(l.article)}</td><td>{l.change > 0 ? `+${l.change}` : l.change}</td><td>{l.reason}</td><td>{l.name}</td></tr>
            ))}
          </Table>
        </>
      )}
    </Shell>
  );
}
