import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getArticles, getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("blog");
  return { title: seo.title, description: seo.description };
}

export default async function BlogPage() {
  const t = await getPage("blog");
  const articles = await getArticles();
  return (
    <>
      <PageHero panels={await getBanner("/blog")} crumbs={[{ label: t.hero.crumb }]} eyebrow={t.hero.eyebrow} title={<Rich text={t.hero.title} />} lead={t.hero.lead} />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  {a.image?.src && <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />}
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
