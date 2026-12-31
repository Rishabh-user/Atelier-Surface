import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import SlabCard from "@/components/site/SlabCard";
import SpecList from "@/components/site/SpecList";
import { buttonVariants } from "@/components/ui/button";
import { getBanner, getBrand, getBrands, getProducts } from "@/lib/cms/data";
import { slugParams } from "@/lib/cms/params";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return slugParams((await getBrands()).map((b) => b.slug));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const b = await getBrand((await params).slug);
  return b ? b.seo : {};
}

async function BrandContent({ params }: Params) {
  const b = await getBrand((await params).slug);
  if (!b) notFound();
  const items = (await getProducts()).filter((p) => p.brandSlug === b.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Brands", href: "/brands" }, { label: b.name }]}
        eyebrow={`${b.material} · Made in ${b.madeIn}`}
        title={b.name}
        lead={b.summary}
        panels={await getBanner(`/brands/${b.slug}`)}
      />
      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-6 text-[17px] leading-[1.8] text-foreground/85">
            {b.intro.map((p) => <p key={p}>{p}</p>)}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link href="/contact?topic=samples" className={buttonVariants({ size: "lg" })}>Request samples <ArrowRight /></Link>
              <Link href="/resources" className="text-link text-ink">Technical resources</Link>
            </div>
          </div>
          <SpecList items={b.specs} />
        </div>
      </section>
      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Collection</p>
          <h2 className="display-h2 mb-12">{items.length} designs</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 lg:gap-x-6">
            {items.slice(0, 8).map((d) => <li key={d.slug}><SlabCard d={d} /></li>)}
          </ul>
          <Link href="/collection" className={`${buttonVariants({ size: "lg", variant: "outline" })} mt-12`}>View the whole collection <ArrowRight /></Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export default function BrandPage({ params }: Params) {
  return (
    <Suspense>
      <BrandContent params={params} />
    </Suspense>
  );
}
