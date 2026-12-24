import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import Image from "next/image";

import JsonLd from "@/components/site/JsonLd";
import { siteUrl } from "@/content/site";
import SlabSwatch from "@/components/site/SlabSwatch";
import type { Design } from "@/content/designs";

/** Inner-page header: breadcrumb, eyebrow, h1, lead and an optional slab visual. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  swatch,
  image,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  swatch?: Pick<Design, "slug" | "palette" | "look">;
  image?: { src: string; alt: string; position?: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ivory">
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
      <div className="grid gap-10 px-[var(--edge)] pb-14 pt-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-20 lg:pt-10">
        <div>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-sage">
              <li>
                <Link href="/" className="hover:text-ink">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="size-3" aria-hidden="true" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-ink">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mb-5 flex items-center gap-4 text-forest">
            <span className="h-px w-10 bg-forest" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="max-w-[16ch] font-serif text-[clamp(44px,6vw,92px)] font-medium leading-[0.98] text-ink">
            {title}
          </h1>
          {lead && <p className="mt-7 max-w-[56ch] text-[18px] leading-[1.75] text-foreground">{lead}</p>}
          {children}
        </div>
        {image ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-sand lg:aspect-[5/4]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "50% 50%" }}
            />
          </div>
        ) : (
          swatch && (
            <div className="relative hidden aspect-[5/4] overflow-hidden lg:block">
              <SlabSwatch id={`hero-${swatch.slug}`} palette={swatch.palette} solid={swatch.look === "Color"} wide />
            </div>
          )
        )}
      </div>
    </section>
  );
}
