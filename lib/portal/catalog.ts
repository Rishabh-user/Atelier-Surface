/** Prices and availability for one signed-in user. Never send another tier's prices to the browser. */
import { finishLabel } from "@/content/pricing";
import { getPriceItems } from "@/lib/cms/data";
import { all } from "@/lib/portal/db";
import { tierPrice, type Tier } from "@/lib/portal/tiers";

export type CatalogRow = { article: string; name: string; finish: string; slug: string; price: number | null; msrp: number | null; exception: boolean; available: number };

export async function catalogFor(user: { id: number; tier: Tier }): Promise<CatalogRow[]> {
  const prices = new Map((await all<{ article: string; msrp: number; net: number }>("select * from prices")).map((p) => [p.article, p]));
  const special = new Map((await all<{ article: string; price: number }>("select article, price from price_exceptions where user_id = ?", user.id)).map((p) => [p.article, p.price]));
  const stock = new Map((await all<{ article: string; n: number }>("select article, on_hand - reserved as n from stock")).map((s) => [s.article, s.n]));
  return (await getPriceItems()).map((i) => {
    const p = prices.get(i.article);
    return {
      article: i.article,
      name: i.name,
      slug: i.slug,
      finish: finishLabel[i.finish],
      msrp: p?.msrp ?? null,
      price: special.get(i.article) ?? (p ? tierPrice(user.tier, p.msrp, p.net) : null),
      exception: special.has(i.article),
      available: stock.get(i.article) ?? 0,
    };
  });
}

/** Returns a function naming an article, e.g. "Verde Alpi, Glossy Mirror". */
export async function articleNames() {
  const names = new Map((await getPriceItems()).map((i) => [i.article, `${i.name}, ${finishLabel[i.finish]}`]));
  return (article: string) => names.get(article) ?? article;
}
