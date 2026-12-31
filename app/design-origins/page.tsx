import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import SlabVisual from "@/components/site/SlabVisual";
import { getBanner, getPage, getParts, getProducts } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPage("designOrigins");
  return { title: t.seo.title, description: t.seo.description };
}

export default async function DesignOriginsPage() {
  const [t, parts, designs] = await Promise.all([getPage("designOrigins"), getParts(), getProducts()]);
  return (
    <>
      <PageHero
        panels={await getBanner("/design-origins")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />

      {/* basis explainer */}
      <section className="section-pad bg-off-white">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.basis.eyebrow}</p>
          <h2 className="display-h2 mb-12 max-w-[20ch]"><Rich text={t.basis.title} /></h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.basis.items.map((b) => (
              <li key={b.label} className="bg-off-white p-8">
                <p className="eyebrow text-forest">{b.label}</p>
                <p className="mt-6 font-serif text-[28px] leading-tight text-ink">&ldquo;{b.say}&hellip;&rdquo;</p>
                <p className="mt-4 text-[14px] leading-[1.7] text-foreground/80">{b.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* parts */}
      {parts.map((p, pi) => {
        const list = designs.filter((d) => d.part === p.part);
        const dark = pi % 2 === 0;
        return (
          <section
            key={p.part}
            id={`part-${p.part}`}
            className={`section-pad ${dark ? "bg-forest-deep text-off-white" : "bg-ivory"}`}
          >
            <div className="mx-auto max-w-[1440px]">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className={`eyebrow mb-4 ${dark ? "text-champagne" : "text-sage"}`}>
                    Part 0{p.part} · {list.length} designs
                  </p>
                  <h2 className={`display-h2 max-w-[18ch] ${dark ? "!text-off-white" : ""}`}>{p.title}</h2>
                </div>
                <p className={`max-w-[48ch] text-[16px] leading-[1.75] ${dark ? "text-off-white/75" : "text-foreground/85"}`}>
                  {p.line}
                </p>
              </div>

              <ul className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => (
                  <li key={d.slug} className={dark ? "bg-off-white/10" : "bg-line"}>
                    <Link
                      href={d.href}
                      className={`group grid h-full grid-cols-[110px_1fr] ${dark ? "bg-forest-deep hover:bg-forest" : "bg-ivory hover:bg-off-white"} transition-colors`}
                    >
                      <div className="aspect-[3/4] overflow-hidden">
                        <div className="size-full transition-transform duration-700 group-hover:scale-110">
                          <SlabVisual id={`o-${d.slug}`} image={d.image} palette={d.palette} look={d.look} alt={`${d.name} porcelain slab`} sizes="110px" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center p-5">
                        <h3 className={`font-serif text-[26px] leading-none ${dark ? "!text-off-white" : ""}`}>{d.name}</h3>
                        <p className={`mt-2 text-[12px] ${dark ? "text-off-white/70" : "text-sage"}`}>{d.stone}</p>
                        <p className={`mt-1 text-[11px] uppercase tracking-[0.14em] ${dark ? "text-champagne" : "text-forest"}`}>
                          {d.region.split(",").slice(-1)[0].trim()}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="section-pad bg-off-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-serif text-[clamp(28px,3.2vw,44px)] leading-tight"><Rich text={t.closing.title} /></h2>
          <p className="max-w-[52ch] text-[16px] leading-[1.75] text-foreground/85">{t.closing.copy}</p>
          <Link href={t.closing.link.href} className="text-link text-ink">
            {t.closing.link.label} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
