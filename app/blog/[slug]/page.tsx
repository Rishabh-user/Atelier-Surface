import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { getArticle, getArticles, getBanner } from "@/lib/cms/data";
import { slugParams } from "@/lib/cms/params";
import { siteUrl } from "@/content/site";
import Body from "./body";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return slugParams((await getArticles()).map((a) => a.slug));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  return a ? { title: a.seoTitle || a.title, description: a.description } : {};
}

async function ArticleContent({ params }: Params) {
  const [articles, { slug }] = await Promise.all([getArticles(), params]);
  const i = articles.findIndex((x) => x.slug === slug);
  const a = articles[i];
  if (!a) notFound();
  const more = [1, 2, 3].map((n) => articles[(i + n) % articles.length]).filter((m, k, list) => m.slug !== a.slug && list.indexOf(m) === k);

  return (
    <>
      <JsonLd data={{ "@type": "Article", headline: a.title, description: a.description, image: `${siteUrl}${a.image.src}`, datePublished: a.date, author: { "@type": "Organization", name: "Atelier Surfaces" }, mainEntityOfPage: `${siteUrl}/blog/${a.slug}` }} />
      <PageHero crumbs={[{ label: "Blog", href: "/blog" }, { label: a.title }]} eyebrow="Journal & Insights" title={a.title} lead={a.standfirst || a.description} panels={await getBanner(`/blog/${a.slug}`)} />
      <article className="section-pad">
        <div className="mx-auto max-w-[760px] space-y-10">
          <p className="eyebrow text-sage">
            By Atelier Surfaces · Published <time dateTime={a.date}>{new Date(`${a.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
          </p>
          {a.sections.map((s, i) => (
            <section key={s.h || i}>
              {s.h && <h2 className="font-serif text-[32px] leading-tight">{s.h}</h2>}
              <Body lines={s.p} />
            </section>
          ))}
          {a.references?.length > 0 && (
            <section className="border-t border-line pt-8">
              <h2 className="eyebrow mb-4 text-sage">References</h2>
              <ul className="space-y-2 text-[14px] text-sage">
                {a.references.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">{r.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="space-y-6 border-t border-line pt-10">
            {a.cta?.href && <Link href={a.cta.href} className={buttonVariants({ size: "lg" })}>{a.cta.label} <ArrowRight /></Link>}
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {a.links?.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-link text-ink">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </article>
      <nav aria-label="More guides" className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-6 text-sage">Keep reading</p>
          <ul className="grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/blog/${m.slug}`} className="block h-full border border-line bg-off-white p-8 transition-colors hover:border-forest">
                  <h2 className="font-serif text-[26px] leading-tight">{m.title}</h2>
                  <p className="mt-3 text-[14px] leading-[1.7] text-sage">{m.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <CtaBand />
    </>
  );
}

export default function ArticlePage({ params }: Params) {
  return (
    <Suspense>
      <ArticleContent params={params} />
    </Suspense>
  );
}
