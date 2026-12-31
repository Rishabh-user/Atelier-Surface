import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import SlabCard from "@/components/site/SlabCard";
import { buttonVariants } from "@/components/ui/button";
import { getProducts, getSets, slabPanels } from "@/lib/cms/data";
import { slugParams } from "@/lib/cms/params";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return slugParams((await getSets()).map((s) => s.id));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getSets()).find((x) => x.id === slug);
  return s
    ? { title: `${s.title}: Porcelain Slabs`, description: `${s.title} collection: ${s.line.toLowerCase()}. Large-format porcelain slabs supplied in Atlanta by Atelier Surfaces.` }
    : {};
}

async function SetContent({ params }: Params) {
  const [{ slug }, designSets, products] = await Promise.all([params, getSets(), getProducts()]);
  const s = designSets.find((x) => x.id === slug);
  if (!s) notFound();
  const items = products.filter((p) => s.slugs.includes(p.slug));

  return (
    <>
      <PageHero crumbs={[{ label: "Products", href: "/collection" }, { label: s.title }]} eyebrow="Collection" title={s.title} lead={`${s.line}. ${items.length} designs.`} panels={await slabPanels(items.map((d) => d.slug))} />
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {items.map((d) => <li key={d.slug}><SlabCard d={d} /></li>)}
          </ul>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-10">
            <Link href="/contact?topic=samples" className={buttonVariants({ size: "lg" })}>Request samples <ArrowRight /></Link>
            {designSets.filter((o) => o.id !== s.id).map((o) => (
              <Link key={o.id} href={`/collections/${o.id}`} className="text-link text-ink">{o.title}</Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export default function CollectionSetPage({ params }: Params) {
  return (
    <Suspense>
      <SetContent params={params} />
    </Suspense>
  );
}
