import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { finishLabel, groupOf, money, priceItems } from "@/content/pricing";
import SlabCard from "@/components/site/SlabCard";
import AddToCart from "@/components/cart/AddToCart";
import SlabVisual from "@/components/site/SlabVisual";
import ProductZoom from "@/components/site/ProductZoom";
import SlabViewer from "@/components/site/SlabViewer";
import JsonLd from "@/components/site/JsonLd";
import SpecList from "@/components/site/SpecList";
import { applicationPages } from "@/content/applications";
import { getBrand } from "@/content/brands";
import { getProduct, products } from "@/content/catalog";
import PrintButton from "@/components/site/PrintButton";
import { siteUrl } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { basisCopy, finishNotes, parts } from "@/content/designs";

export function generateStaticParams() {
  return products.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getProduct(slug);
  if (!d) return {};
  const full = `${d.name}: ${d.pattern}. ${d.brand} ${d.thicknesses[0]} porcelain slab, ${d.size.split(" (")[0]}. Samples and quotes in Atlanta.`;
  return {
    title: `${d.name} Porcelain Slab`,
    description: full.length <= 160 ? full : `${d.name}: ${d.thicknesses[0]} ${d.brand} porcelain slab. Samples and quotes from Atelier Surfaces in Atlanta.`,
  };
}

async function DesignContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getProduct(slug);
  if (!d) notFound();

  const part = parts.find((p) => p.part === d.part)!;
  const items = priceItems.filter((p) => p.slug === d.slug);
  const basis = basisCopy[d.basisTag];
  const related = products.filter((x) => x.part === d.part && x.slug !== d.slug).slice(0, 4);
  const idx = products.findIndex((x) => x.slug === d.slug);
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];

  const brand = getBrand(d.brandSlug)!;

  return (
    <>
      <JsonLd
        data={{
          "@type": "Product",
          name: `${d.name} porcelain slab`,
          description: d.pattern,
          image: d.image ? `${siteUrl}${d.image}` : undefined,
          brand: { "@type": "Brand", name: brand.name },
          material: brand.material,
          sku: d.codes.map((c) => c.sku).join(", "),
          url: `${siteUrl}${d.href}`,
        }}
      />
      <PageHero
        crumbs={[{ label: "Collection", href: "/collection" }, { label: d.name }]}
        eyebrow={`${part.title} · ${d.look}`}
        title={d.name}
        lead={d.pattern}
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <ProductZoom src={d.image} className="aspect-[4/5] bg-sand md:aspect-[16/10] lg:aspect-[4/5]">
              <div className="size-full overflow-hidden"><div className="img-settle size-full">
                <SlabVisual id={`detail-${d.slug}`} image={d.image} palette={d.palette} look={d.look} alt={`${d.name} porcelain slab`} sizes="(min-width:1024px) 45vw, 100vw" priority wide className="!h-full" />
              </div></div>
            </ProductZoom>
            {d.image && <SlabViewer src={d.image} name={d.name} />}
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-sage">
              Florim photography · request a sample to see true color and finish
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-sage">The story in the stone</p>
            <p className="font-serif text-[clamp(18px,1.5vw,21px)] leading-[1.7] text-ink">{d.story}</p>

            <dl className="mt-12 divide-y divide-line border-y border-line text-[15px]">
              <div className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="eyebrow text-sage">Palette</dt>
                <dd>{d.paletteText}</dd>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="eyebrow text-sage">{basis.say}</dt>
                <dd>{d.stone}</dd>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="eyebrow text-sage">Origin</dt>
                <dd>{d.region}</dd>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="eyebrow text-sage">Basis</dt>
                <dd>
                  <span className="mr-2 inline-block border border-forest px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-forest">
                    {d.basisTag.toLowerCase().replace("-", " ")}
                  </span>
                  <span className="text-foreground/80">{basis.note}</span>
                </dd>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="eyebrow text-sage">Format</dt>
                <dd>{d.size} · {d.thicknesses.join(", ")} · mesh-backed</dd>
              </div>
            </dl>

            <h2 className="mt-12 font-serif text-[32px]">Finishes, price &amp; order</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {items.length > 0
                ? items.map((it) => {
                    const g = groupOf(it.group);
                    return (
                      <li key={it.article} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-serif text-[24px] leading-none">{finishLabel[it.finish]}</p>
                          <p className="mt-1.5 max-w-[46ch] text-[13px] text-sage">{finishNotes[it.finish]}</p>
                          <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-ink">Article {it.article} · Price group {it.group}</p>
                        </div>
                        <div className="flex items-center gap-5 sm:text-right">
                          <div>
                            <p className="font-serif text-[28px] leading-none tabular-nums">{money(g.msrp)}</p>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-sage">per slab, suggested retail</p>
                          </div>
                          <AddToCart article={it.article} />
                        </div>
                      </li>
                    );
                  })
                : d.codes.map((c) => (
                    <li key={c.sku} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-serif text-[24px] leading-none">{c.finish}</p>
                        <p className="mt-1.5 max-w-[46ch] text-[13px] text-sage">{finishNotes[c.finish]}</p>
                      </div>
                      <p className="text-[12px] uppercase tracking-[0.16em] text-ink">SKU {c.sku}</p>
                    </li>
                  ))}
            </ul>
            <p className="mt-3 text-[12px] leading-[1.6] text-sage">
              Suggested retail (MSRP) in USD per 63″ × 126″ × 12 mm slab, for material only. Confirm availability, tax, delivery, fabrication and installation in your project quote.{" "}
              <Link href="/pricing" className="text-link text-forest">See all price groups</Link>
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={`/contact?topic=samples&design=${encodeURIComponent(d.name)}`}
                className={buttonVariants({ size: "lg" })}
              >
                Request a sample <ArrowRight />
              </Link>
              <Link href={`/contact?topic=quote&design=${encodeURIComponent(d.name)}`} className="text-link text-ink">Request a quote</Link>
              <Link href="/trade" className="text-link text-ink">Trade pricing</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-3">
          <div>
            <h2 className="mb-6 font-serif text-[32px]">Technical specifications</h2>
            <SpecList items={brand.specs} />
            <div className="mt-6"><PrintButton label="Print this spec sheet" /></div>
          </div>
          <div>
            <h2 className="mb-6 font-serif text-[32px]">Where to use it</h2>
            <ul className="divide-y divide-line border-y border-line">
              {applicationPages.map((a) => (
                <li key={a.slug}>
                  <Link href={`/applications/${a.slug}`} className="flex items-center justify-between gap-4 py-4 text-[15px] text-ink hover:text-forest">
                    {a.name} <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-serif text-[32px]">Documents &amp; availability</h2>
            <ul className="space-y-3 text-[15px]">
              <li><a className="text-link text-ink" href="/downloads/Atelier_Surfaces_Florim_Stone_Brochure.pdf" download>FLORIM stone brochure (PDF)</a></li>
              <li><a className="text-link text-ink" href="/downloads/Atelier_Surfaces_Homeowner_Slab_Price_Guide_Dec2026.pdf" download>Slab price guide (PDF)</a></li>
              <li><a className="text-link text-ink" href="https://www.florim.com/en/download" target="_blank" rel="noreferrer">FLORIM data sheets and certifications</a></li>
              <li><Link className="text-link text-ink" href="/resources">All technical resources</Link></li>
            </ul>
            <p className="mt-8 text-[14px] leading-[1.7] text-sage">Availability is confirmed for each order. Ask before you specify a slab for a dated project.</p>
            <Link href={`/contact?topic=inventory&design=${encodeURIComponent(d.name)}`} className={`${buttonVariants({ variant: "outline" })} mt-4`}>Check availability</Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-ivory">
          <div className="mx-auto max-w-[1440px]">
            <p className="eyebrow mb-4 text-sage">More from</p>
            <h2 className="display-h2 mb-12 max-w-[20ch]">{part.title}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 lg:gap-x-6">
              {related.map((r) => (
                <li key={r.slug}>
                  <SlabCard d={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav aria-label="Previous and next design" className="border-y border-line">
        <div className="grid grid-cols-2 divide-x divide-line">
          <Link href={prev.href} className="py-8 pl-[max(var(--gutter),calc((100vw-1440px)/2))] pr-6 transition-colors hover:bg-ivory">
            <p className="eyebrow text-sage">← Previous</p>
            <p className="mt-2 font-serif text-[26px]">{prev.name}</p>
          </Link>
          <Link href={next.href} className="py-8 pl-6 pr-[max(var(--gutter),calc((100vw-1440px)/2))] text-right transition-colors hover:bg-ivory">
            <p className="eyebrow text-sage">Next →</p>
            <p className="mt-2 font-serif text-[26px]">{next.name}</p>
          </Link>
        </div>
      </nav>

      <CtaBand />
    </>
  );
}

export default function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[70svh] bg-ivory" aria-hidden="true" />}>
      <DesignContent params={params} />
    </Suspense>
  );
}
