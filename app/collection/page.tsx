import type { Metadata } from "next";
import { Suspense } from "react";

import CollectionBrowser from "@/components/site/CollectionBrowser";
import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage, getProducts } from "@/lib/cms/data";

/** Fills {designs} and {codes} with the current counts. */
async function counter() {
  const products = await getProducts();
  const codes = products.reduce((n, p) => n + p.codes.length, 0);
  return (text: string) => text.replaceAll("{designs}", String(products.length)).replaceAll("{codes}", String(codes));
}

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("collection");
  const count = await counter();
  return { title: count(seo.title), description: count(seo.description) };
}

export default async function CollectionPage() {
  const t = await getPage("collection");
  const count = await counter();
  return (
    <>
      <PageHero
        panels={await getBanner("/collection")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={count(t.hero.lead)}
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <Suspense fallback={<div className="h-96" />}>
            <CollectionBrowser />
          </Suspense>
          <p className="mt-14 text-[12px] text-sage">{count(t.note)}</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
