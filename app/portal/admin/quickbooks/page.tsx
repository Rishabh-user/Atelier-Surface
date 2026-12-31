import Link from "next/link";

import { importQbItems } from "@/app/portal/actions";
import { field, Label, Shell, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { articleNames } from "@/lib/portal/catalog";
import { getPriceItems } from "@/lib/cms/data";
import { all } from "@/lib/portal/db";
import { buildInvoice } from "@/lib/portal/quickbooks";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function QuickBooksPage() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("manager");
  const [priceItems, articleName] = await Promise.all([getPriceItems(), articleNames()]);
  const items = new Map((await all<{ article: string; item: string }>("select * from qb_items")).map((q) => [q.article, q.item]));
  const orders = await all<{ id: number; po: string }>("select id, po from orders where status != 'cancelled' order by id desc limit 50");
  const invoices = await Promise.all(orders.map((o) => buildInvoice(o.id)));
  return (
    <Shell title="QuickBooks" user={user}>
      <p className="mb-8 max-w-[75ch] border-l-2 border-champagne bg-ivory px-5 py-4 text-[15px] leading-[1.7]">
        <strong className="font-medium">Dry run only. Live synchronisation is off.</strong> Nothing is sent to QuickBooks. Match each article to
        your QuickBooks item, check an order, then download the file and test it in a QuickBooks sandbox or copy company.
      </p>
      <h2 className="mb-4 font-serif text-[28px]">Test an order</h2>
      {orders.length === 0 ? (
        <p className="mb-10 text-sage">No orders yet.</p>
      ) : (
        <Table head={["Order", "PO", "Check", "File"]}>
          {orders.map((o, n) => {
            const inv = invoices[n]!;
            return (
              <tr key={o.id}>
                <td>WEB-{o.id}</td>
                <td>{o.po}</td>
                <td>{inv.problems.length ? inv.problems.join(" ") : "All lines matched"}</td>
                <td>{!inv.problems.length && <Link href={`/portal/quickbooks/${o.id}`} prefetch={false} className="text-link text-ink">Download CSV</Link>}</td>
              </tr>
            );
          })}
        </Table>
      )}
      <h2 className="mb-4 mt-12 font-serif text-[28px]">Item matching</h2>
      <form action={importQbItems} className="mb-8 max-w-[640px] space-y-4">
        <Label text="CSV file: article,QuickBooks item name"><input type="file" name="file" accept=".csv,text/csv" required className={field} /></Label>
        <Button type="submit">Import matching</Button>
      </form>
      <Table head={["Article", "Design / finish", "QuickBooks item"]}>
        {priceItems.map((p) => (
          <tr key={p.article}><td>{p.article}</td><td>{articleName(p.article)}</td><td>{items.get(p.article) ?? <span className="text-destructive">Not matched</span>}</td></tr>
        ))}
      </Table>
    </Shell>
  );
}
