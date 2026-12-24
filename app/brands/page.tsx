import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { brands } from "@/content/brands";

export const metadata: Metadata = {
  title: "Surface Brands",
  description: "The surface manufacturers Atelier Surfaces supplies in Georgia, starting with FLORIM stone porcelain slabs from Italy.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Brands" }]}
        eyebrow="Who we represent"
        title={<>Surfaces with a <em className="text-forest">pedigree.</em></>}
        lead="We work with manufacturers whose material, technical documentation and support we can stand behind."
      />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-12">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link href={`/brands/${b.slug}`} className="group grid gap-8 border border-line lg:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image src={b.image.src} alt={b.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-center gap-5 p-8 lg:p-12">
                  <p className="eyebrow text-sage">{b.material} · Made in {b.madeIn}</p>
                  <h2 className="display-h2">{b.name}</h2>
                  <p className="max-w-[48ch] text-[17px] leading-[1.75] text-foreground/85">{b.summary}</p>
                  <span className="text-link inline-flex items-center gap-2 text-ink">Explore the brand <ArrowRight className="size-4" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
