import type { Metadata } from "next";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import { Grid, LinkRow, Opening, Procurement, Topics } from "@/components/site/Hub";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { brandHref } from "@/content/brands";
import { getBanner, getBrands, getPage, getProducts } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("porcelainSlabs");
  return { title: { absolute: seo.title }, description: seo.description };
}

export default async function PorcelainSlabsPage() {
  const [t, brands, all] = await Promise.all([getPage("porcelainSlabs"), getBrands(), getProducts()]);
  const products = all.filter((p) => /porcelain/i.test(p.material));
  return (
    <>
      <PageHero panels={await getBanner("/porcelain-slabs")} crumbs={[{ label: t.hero.crumb }]} eyebrow={t.hero.eyebrow} title={<Rich text={t.hero.title} />} lead={t.hero.lead} />
      <Opening paragraphs={t.opening} primary={t.primary} secondary={t.secondary}>
        <ul className="divide-y divide-line self-start border-y border-line">
          {brands.filter((b) => /porcelain/i.test(b.material)).map((b) => (
            <li key={b.slug}>
              <Link href={brandHref(b.slug)} className="block py-5 hover:bg-ivory">
                <span className="font-serif text-[30px] leading-tight">{b.name}</span>
                <span className="mt-2 block text-[14px] leading-[1.7] text-sage">{b.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Opening>
      <Grid eyebrow={t.grid.eyebrow} title={t.grid.title} products={products} />
      <section className="section-pad border-b border-line">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="display-h2 mb-6">{t.applications.title}</h2>
          <LinkRow links={t.applications.links} />
          <p className="mt-6 text-[14px] text-sage">{t.applications.note}</p>
        </div>
      </section>
      <Topics title={t.education.title} items={t.education.items} />
      <Procurement {...t.procurement} links={t.links} />
      <CtaBand />
    </>
  );
}
