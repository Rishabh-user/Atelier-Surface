import type { Metadata } from "next";

import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import TradeAccountForm from "@/components/site/TradeAccountForm";
import { getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("tradeApply");
  return { title: seo.title, description: seo.description };
}

export default async function TradeApplyPage() {
  const t = await getPage("tradeApply");
  return (
    <>
      <PageHero panels={await getBanner("/trade/apply")} crumbs={[{ label: "Trade", href: "/trade" }, { label: t.hero.crumb }]} eyebrow={t.hero.eyebrow} title={<Rich text={t.hero.title} />} lead={t.hero.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-[860px]">
          <TradeAccountForm note={t.form.note} />
        </div>
      </section>
    </>
  );
}
