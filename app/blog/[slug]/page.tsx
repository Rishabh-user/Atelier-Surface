import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { articles, getArticle, published } from "@/content/articles";
import { siteUrl } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.description } : {};
}

async function ArticleContent({ params }: Params) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const i = articles.indexOf(a);
  const more = [1, 2, 3].map((n) => articles[(i + n) % articles.length]);

  return (
    <>
      <JsonLd data={{ "@type": "Article", headline: a.title, description: a.description, image: `${siteUrl}${a.image.src}`, datePublished: published, author: { "@type": "Organization", name: "Atelier Surfaces" }, mainEntityOfPage: `${siteUrl}/blog/${a.slug}` }} />
      <PageHero crumbs={[{ label: "Blog", href: "/blog" }, { label: a.title }]} eyebrow="Guide" title={a.title} lead={a.description} image={a.image} />
      <article className="section-pad">
        <div className="mx-auto max-w-[760px] space-y-10">
          {a.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-serif text-[32px] leading-tight">{s.h}</h2>
              {s.p.map((p) => <p key={p} className="mt-4 text-[17px] leading-[1.8] text-foreground/85">{p}</p>)}
            </section>
          ))}
          <div className="flex flex-wrap items-center gap-6 border-t border-line pt-10">
            <Link href="/contact?topic=samples" className={buttonVariants({ size: "lg" })}>Request samples <ArrowRight /></Link>
            <Link href={a.related.href} className="text-link text-ink">{a.related.label}</Link>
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
