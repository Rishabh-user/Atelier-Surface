/** The parts the two commercial pages (FLORIM and porcelain) share. */
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SlabShop from "@/components/site/SlabShop";
import { buttonVariants } from "@/components/ui/button";
import type { Product } from "@/lib/cms/data";

type Action = { label: string; href: string };

const outside = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

export function LinkRow({ links }: { links: Action[] }) {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-3">
      {links.map((l) => (
        <li key={l.href}><Link href={l.href} className="text-link text-ink" {...outside(l.href)}>{l.label}</Link></li>
      ))}
    </ul>
  );
}

export function Opening({ paragraphs, primary, secondary, children }: { paragraphs: string[]; primary: Action; secondary: Action; children?: React.ReactNode }) {
  return (
    <section className="section-pad">
      <div className={`mx-auto grid max-w-[1440px] gap-12 ${children ? "lg:grid-cols-2 lg:gap-24" : ""}`}>
        <div className="max-w-[760px] space-y-6 text-[17px] leading-[1.8] text-foreground/85">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link href={primary.href} className={buttonVariants({ size: "lg" })}>{primary.label} <ArrowRight /></Link>
            <Link href={secondary.href} className="text-link text-ink">{secondary.label}</Link>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Grid({ eyebrow, title, products }: { eyebrow: string; title: string; products: Product[] }) {
  return (
    <section id="slabs" className="section-pad bg-ivory">
      <div className="mx-auto max-w-[1440px]">
        <p className="eyebrow mb-4 text-sage">{eyebrow}</p>
        <h2 className="display-h2 mb-10">{title}</h2>
        <SlabShop products={products.map((p) => ({ ...p, story: undefined }))} />
      </div>
    </section>
  );
}

export function Topics({ title, items, links }: { title: string; items: { h: string; p: string }[]; links?: Action[] }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="display-h2 mb-10">{title}</h2>
        <div className={`grid gap-px border border-line bg-line md:grid-cols-2 ${items.length % 2 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
          {items.map((t) => (
            <div key={t.h} className="bg-off-white p-7">
              <h3 className="font-serif text-[26px] leading-tight">{t.h}</h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-foreground/80">{t.p}</p>
            </div>
          ))}
          {/* five topics leave one empty cell, which would otherwise show as a grey block */}
          {items.length % 2 === 1 && <div className="hidden bg-off-white md:block" aria-hidden="true" />}
        </div>
        {links && <div className="mt-8"><LinkRow links={links} /></div>}
      </div>
    </section>
  );
}

export function Procurement({ title, body, button, links }: { title: string; body: string; button: Action; links: Action[] }) {
  return (
    <section className="section-pad bg-ivory">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="display-h2 mb-6">{title}</h2>
        <p className="max-w-[70ch] text-[17px] leading-[1.8] text-foreground/85">{body}</p>
        <Link href={button.href} className={`${buttonVariants({ size: "lg" })} mt-8`}>{button.label} <ArrowRight /></Link>
        <div className="mt-10 border-t border-line pt-8"><LinkRow links={links} /></div>
      </div>
    </section>
  );
}
