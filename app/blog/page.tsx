import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Porcelain Guides & Design Articles",
  description: "Guides to porcelain slabs: porcelain vs. quartz, kitchens, showers, fireplaces, outdoor kitchens, care and design.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Blog" }]} eyebrow="Guides & ideas" title={<>Know the <em className="text-forest">material.</em></>} lead="Practical reading for homeowners and the trade." />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                </div>
                <h2 className="mt-5 font-serif text-[30px] leading-tight">{a.title}</h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-foreground/80">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
