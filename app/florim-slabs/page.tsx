import type { Metadata } from "next";

import CtaBand from "@/components/site/CtaBand";
import { Grid, Opening, Procurement, Topics } from "@/components/site/Hub";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import SpecList from "@/components/site/SpecList";
import { getBanner, getBrand, getPage, getProducts } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("florimSlabs");
  return { title: { absolute: seo.title }, description: seo.description };
}

export default async function FlorimSlabsPage() {
  const [t, brand, all] = await Promise.all([getPage("florimSlabs"), getBrand("florim"), getProducts()]);
  const products = all.filter((p) => p.brandSlug === "florim");
  const finishes = new Intl.ListFormat("en-US").format(new Set(products.flatMap((p) => p.codes.map((c) => c.finish))));
  const fill = (s: string) => s.replace("{size}", brand?.size ?? "").replace("{thickness}", brand?.thicknesses.join(", ") ?? "").replace("{finishes}", finishes);
  return (
    <>
      <PageHero panels={await getBanner("/florim-slabs")} crumbs={[{ label: t.hero.crumb }]} eyebrow={t.hero.eyebrow} title={<Rich text={t.hero.title} />} lead={t.hero.lead} />
      <Opening paragraphs={t.opening} primary={t.primary} secondary={t.secondary}>
        {brand && <SpecList items={brand.specs} />}
      </Opening>
      <Grid eyebrow={t.grid.eyebrow} title={t.grid.title} products={products} />
      <Topics title={t.why.title} items={t.why.items} links={t.why.links} />
      <section className="section-pad border-t border-line">
        <div className="mx-auto max-w-[860px]">
          <h2 className="display-h2 mb-8">Questions</h2>
          <div className="divide-y divide-line border-y border-line">
            {t.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer font-serif text-[24px] leading-tight">{f.q}</summary>
                <p className="mt-3 text-[16px] leading-[1.8] text-foreground/85">{fill(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Procurement {...t.procurement} links={t.links} />
      <CtaBand />
    </>
  );
}
