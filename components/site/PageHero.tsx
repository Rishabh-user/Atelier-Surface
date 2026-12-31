import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import JsonLd from "@/components/site/JsonLd";
import { banners, type Panel } from "@/content/banners";
import { siteUrl } from "@/content/site";
import { cn } from "@/lib/utils";

const specs = [
  ["Format", "63″ × 126″"],
  ["Thickness", "12 mm"],
  ["Origin", "Made in Italy"],
  ["Showroom", "Atlanta, GA"],
];

/**
 * Inner-page header, laid out like an architect's drawing: a band of four photo
 * panels with a ruled title block over its lower edge. The photos come from
 * content/banners.ts, or from `panels` for pages that show named slabs.
 */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  panels,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  panels?: Panel[];
  children?: ReactNode;
}) {
  const set = panels ?? banners[crumbs[crumbs.length - 1].label] ?? banners.Brands;

  return (
    <section className="relative border-b border-line bg-ivory pb-10 lg:pb-16">
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: c.href ? `${siteUrl}${c.href}` : undefined,
          })),
        }}
      />

      <div className="relative h-[clamp(260px,50vh,560px)] overflow-hidden bg-forest-deep">
        <div className="absolute inset-0 flex gap-[3px] bg-off-white">
          {set.map(([src, alt, position, caption, href], i) => (
            <div
              key={src}
              className={cn(
                "group relative min-w-0 flex-1 overflow-hidden transition-[flex-grow] duration-700 ease-out lg:hover:grow-[1.8]",
                i > 1 && "hidden md:block",
              )}
            >
              <Image
                src={src}
                alt={alt}
                fill
                loading="eager"
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 1024px) 40vw, 50vw"
                className="hero-zoom object-cover"
                style={{ objectPosition: position ?? "50% 50%" }}
              />
              <span className="slab-lift pointer-events-none absolute inset-0 bg-ivory" style={{ animationDelay: `${i * 0.12}s` }} aria-hidden="true" />
              {caption && (
                <span className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%-24px)] bg-off-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ink">
                  {caption}
                </span>
              )}
              {href && <Link href={href} className="absolute inset-0" aria-label={`View ${caption}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="relative -mt-14 px-[var(--edge)] lg:-mt-28">
        <div className="hero-rise border border-ink/20 bg-off-white shadow-[0_24px_60px_-40px_rgba(20,39,29,0.6)]">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="p-6 md:p-10 lg:p-12">
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sage">
                  <li>
                    <Link href="/" className="hover:text-ink">Home</Link>
                  </li>
                  {crumbs.map((c) => (
                    <li key={c.label} className="flex items-center gap-2">
                      <span aria-hidden="true">/</span>
                      {c.href ? (
                        <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                      ) : (
                        <span aria-current="page" className="text-ink">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
              <p className="eyebrow mb-4 text-forest">{eyebrow}</p>
              <h1 className="max-w-[16ch] font-serif text-[clamp(40px,4.6vw,76px)] font-medium leading-[1] text-ink">
                {title}
              </h1>
            </div>
            {(lead || children) && (
              <div className="flex min-w-0 flex-col justify-end border-t border-ink/20 p-6 md:p-10 lg:border-l lg:border-t-0 lg:p-12">
                {lead && <p className="max-w-[52ch] text-[17px] leading-[1.75] text-foreground">{lead}</p>}
                {children}
              </div>
            )}
          </div>
          <dl className="grid grid-cols-2 gap-px border-t border-ink/20 bg-ink/20 md:grid-cols-4">
            {specs.map(([label, value]) => (
              <div key={label} className="bg-off-white px-6 py-4 md:px-5 lg:px-12">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-sage">{label}</dt>
                <dd className="mt-1 font-serif text-[18px] text-ink lg:text-[20px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
