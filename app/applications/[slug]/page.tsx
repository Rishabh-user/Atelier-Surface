import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import SlabCard from "@/components/site/SlabCard";
import { buttonVariants } from "@/components/ui/button";
import { getApplication, getApplications, getBanner, getProducts } from "@/lib/cms/data";
import { slugParams } from "@/lib/cms/params";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return slugParams((await getApplications()).map((a) => a.slug));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = await getApplication((await params).slug);
  return a ? a.seo : {};
}

async function ApplicationContent({ params }: Params) {
  const a = await getApplication((await params).slug);
  if (!a) notFound();
  const products = await getProducts();
  const picks = a.designs.flatMap((slug) => products.find((d) => d.slug === slug) ?? []);

  return (
    <>
      <PageHero crumbs={[{ label: "Applications", href: "/applications" }, { label: a.name }]} eyebrow="Application" title={a.h1} lead={a.lead} panels={await getBanner(`/applications/${a.slug}`)} />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-px border border-line bg-line md:grid-cols-3">
          {a.benefits.map((b) => (
            <li key={b.t} className="bg-off-white p-8">
              <h2 className="font-serif text-[30px] leading-tight">{b.t}</h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-foreground/85">{b.c}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">Before you specify</p>
            <h2 className="display-h2">Plan it properly.</h2>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact?topic=consultation" className={buttonVariants({ size: "lg" })}>Book a consultation <ArrowRight /></Link>
              <Link href="/resources" className="text-link text-ink">Technical resources</Link>
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line text-[16px] leading-[1.75]">
            {a.plan.map((p) => <li key={p} className="py-5">{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">A starting shortlist</p>
          <h2 className="display-h2 mb-12">Designs to consider.</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 lg:gap-x-6">
            {picks.map((d) => <li key={d.slug}><SlabCard d={d} /></li>)}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export default function ApplicationRoute({ params }: Params) {
  return (
    <Suspense>
      <ApplicationContent params={params} />
    </Suspense>
  );
}
