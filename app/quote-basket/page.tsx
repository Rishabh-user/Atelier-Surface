import type { Metadata } from "next";

import CartView from "@/components/cart/CartView";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("quoteBasket");
  return { title: seo.title, description: seo.description };
}

export default async function CartPage() {
  const t = await getPage("quoteBasket");
  return (
    <>
      <PageHero
        panels={await getBanner("/quote-basket")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />
      <section className="section-pad">
        <CartView />
      </section>
    </>
  );
}
