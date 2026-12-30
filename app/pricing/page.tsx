import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import AddToCart from "@/components/cart/AddToCart";
import { CartLineThumb } from "@/components/cart/CartDrawer";
import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import PrintButton from "@/components/site/PrintButton";
import { buttonVariants } from "@/components/ui/button";
import { finishLabel, money, priceGroups, priceItems, slabFacts } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing & Price Groups",
  description:
    "Florim Stone 12 mm slabs in six price groups. Suggested retail per 63×126 inch slab and per square foot, with the full article list.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Six price groups · 34 articles"
        title={
          <>
            Simple pricing, <em className="text-forest">by price group.</em>
          </>
        }
        lead="Every Florim Stone design sits in one of six price groups, set by look and finish. Prices below are suggested retail per full slab, for material only."
        image={{ src: "/img/kitchen-tall.jpg", alt: "Stone-effect porcelain kitchen", position: "center 40%" }}
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#price-list" className={buttonVariants({ size: "lg" })}>
            Jump to price list <ArrowRight />
          </a>
          <Link href="/contact?topic=quote" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Request a project quote
          </Link>
          <PrintButton label="Print price guide" />
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Price groups</p>
          <h2 className="display-h2 max-w-[20ch]">One slab size, six price groups.</h2>
          <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.8] text-foreground/85">
            Each slab is {slabFacts.size}. Prices are per slab at suggested retail and cover the material only; availability, tax, delivery, fabrication and installation are quoted by project.
          </p>

          <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {priceGroups.map((g) => (
              <li key={g.group} className="bg-off-white p-8">
                <p className="eyebrow text-sage">Price group {g.group}</p>
                <h3 className="mt-3 font-serif text-[30px] leading-tight">{g.name}</h3>
                <p className="mt-1 min-h-[2.8em] text-[13px] leading-[1.6] text-sage">{g.covers}</p>
                <p className="mt-6 font-serif text-[48px] leading-none tabular-nums">{money(g.msrp)}</p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-sage">per slab, suggested retail</p>
                <a href={`#group-${g.group}`} className="text-link mt-6 inline-block text-ink">
                  {priceItems.filter((p) => p.group === g.group).length} articles
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="price-list" className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Full price list</p>
          <h2 className="display-h2 mb-4 max-w-[20ch]">Choose your slabs.</h2>
          <p className="mb-14 max-w-[58ch] text-[15px] leading-[1.75] text-sage">Add any article to your cart, then send the cart to us as a quote request.</p>

          <div className="space-y-16">
            {priceGroups.map((g) => (
              <div key={g.group} id={`group-${g.group}`} className="scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-4">
                  <h3 className="font-serif text-[32px] leading-none">
                    <span className="mr-3 text-sage">{g.group}</span>
                    {g.name}
                  </h3>
                  <p className="text-[13px] tabular-nums text-ink">
                    {money(g.msrp)} per slab
                  </p>
                </div>
                <ul className="divide-y divide-line">
                  {priceItems
                    .filter((p) => p.group === g.group)
                    .map((p) => (
                      <li key={p.article} className="grid grid-cols-[56px_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[56px_1.3fr_1fr_auto_auto] sm:gap-6">
                        <Link href={`/collection/${p.slug}`} className="relative h-20 w-14 overflow-hidden bg-sand">
                          <CartLineThumb slug={p.slug} name={p.name} />
                        </Link>
                        <div>
                          <Link href={`/collection/${p.slug}`} className="font-serif text-[24px] leading-tight hover:text-forest">{p.name}</Link>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-sage sm:hidden">{finishLabel[p.finish]} · {p.look}</p>
                        </div>
                        <p className="hidden text-[12px] uppercase tracking-[0.14em] text-sage sm:block">
                          {finishLabel[p.finish]} · {p.look}
                          <span className="mt-1 block normal-case tracking-normal">Article {p.article}</span>
                        </p>
                        <p className="hidden text-right text-[15px] tabular-nums sm:block">{money(g.msrp)}</p>
                        <AddToCart article={p.article} size="sm" label="Add" className="no-print" />
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-14 max-w-[80ch] text-[12px] leading-[1.7] text-sage">
            Prices are suggested retail in USD per slab ({slabFacts.size}) for material only. Confirm availability, tax, delivery, fabrication and installation in your
            project quote. Request a sample to see the finish in person. Trade accounts receive separate project pricing.
          </p>
        </div>
      </section>

      <CtaBand title="Want trade pricing for your project?" copy="Open a trade account for fabricator pricing, designer and builder rewards, and slab-yard support in Atlanta." />
    </>
  );
}
