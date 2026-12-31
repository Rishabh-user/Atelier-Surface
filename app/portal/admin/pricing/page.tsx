import { importPrices } from "@/app/portal/actions";
import { field, Label, Shell, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { articleNames } from "@/lib/portal/catalog";
import { getPriceItems } from "@/lib/cms/data";
import { all, get } from "@/lib/portal/db";
import { tierPrice, tiers, usd, type Tier } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function PricingAdminPage() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("manager");
  const [priceItems, articleName] = await Promise.all([getPriceItems(), articleNames()]);
  const prices = new Map((await all<{ article: string; msrp: number; net: number }>("select * from prices")).map((p) => [p.article, p]));
  const version = (await get<{ value: string }>("select value from settings where key = 'price_version'"))?.value ?? "Retail prices of December 14, 2026; fabricator net of December 10, 2026";
  const keys = Object.keys(tiers) as Tier[];
  return (
    <Shell title="Price list" user={user}>
      <p className="mb-6 text-sage">In use: {version}. Confidential: net prices are shown to managers only.</p>
      <form action={importPrices} className="mb-10 max-w-[640px] space-y-4">
        <Label text="List name"><input name="version" placeholder="Revised price list, December 14, 2026" className={field} /></Label>
        <Label text="CSV file: article,msrp,net"><input type="file" name="file" accept=".csv,text/csv" required className={field} /></Label>
        <Button type="submit">Replace prices</Button>
        <p className="text-[13px] text-sage">The public price pages and PDF price guides are separate and need updating too.</p>
      </form>
      <Table head={["Design / finish", ...keys.map((k) => tiers[k].label)]}>
        {priceItems.map((i) => {
          const p = prices.get(i.article);
          return (
            <tr key={i.article}>
              <td>{articleName(i.article)}</td>
              {keys.map((k) => <td key={k} className="tabular-nums">{p ? usd(tierPrice(k, p.msrp, p.net)) : "none"}</td>)}
            </tr>
          );
        })}
      </Table>
    </Shell>
  );
}
