import type { Metadata } from "next";
import { Check, Droplets, Flame, Leaf, Scaling, ShieldCheck, Sun } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage } from "@/lib/cms/data";

const icons = [Flame, Droplets, ShieldCheck, Sun, Leaf, Scaling];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPage("performance");
  return { title: t.seo.title, description: t.seo.description };
}

export default async function PerformancePage() {
  const t = await getPage("performance");
  return (
    <>
      <PageHero
        panels={await getBanner("/performance")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.benefits.eyebrow}</p>
          <h2 className="display-h2 mb-14 max-w-[20ch]"><Rich text={t.benefits.title} /></h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.benefits.items.map((b, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={b.title} className="bg-off-white p-8 lg:p-10">
                  <Icon className="size-7 text-forest" strokeWidth={1.25} aria-hidden="true" />
                  <h3 className="mt-8 font-serif text-[30px] leading-none">{b.title}</h3>
                  <p className="mt-4 text-[15px] leading-[1.75] text-foreground/85">{b.copy}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-forest-deep text-off-white">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-champagne">{t.numbers.eyebrow}</p>
          <h2 className="display-h2 mb-14 max-w-[20ch] !text-off-white"><Rich text={t.numbers.title} em="text-champagne" /></h2>
          <ul className="grid gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {t.numbers.items.map((n) => (
              <li key={n.label} className="bg-forest-deep p-8">
                <p className="font-serif text-[clamp(44px,4.4vw,68px)] leading-none">
                  {n.value}
                  {n.unit && <span className="ml-2 text-[0.4em] text-champagne">{n.unit}</span>}
                </p>
                <p className="eyebrow mt-4 text-champagne">{n.label}</p>
                <p className="mt-3 text-[14px] leading-[1.65] text-off-white/70">{n.copy}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[78ch] text-[15px] leading-[1.8] text-off-white/75">{t.numbers.note}</p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.compare.eyebrow}</p>
          <h2 className="display-h2 mb-12 max-w-[22ch]"><Rich text={t.compare.title} /></h2>
          <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-sage md:hidden">{t.compare.swipeHint}</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-ink">
                  {["", ...t.compare.columns].map((h, i) => (
                    <th key={i} scope="col" className={`px-4 py-4 font-serif text-[22px] font-medium ${i === 1 ? "bg-forest text-off-white" : "text-ink"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compare.rows.map((r) => (
                  <tr key={r.topic} className="border-b border-line align-top">
                    <th scope="row" className="eyebrow px-4 py-5 text-sage">{r.topic}</th>
                    {[r.porcelain, r.quartz, r.granite].map((c, i) => (
                      <td key={i} className={`px-4 py-5 leading-[1.6] ${i === 0 ? "bg-off-white font-medium text-ink" : "text-foreground/80"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[80ch] text-[12px] leading-[1.7] text-sage">{t.compare.note}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">{t.answers.eyebrow}</p>
            <h2 className="display-h2"><Rich text={t.answers.title} /></h2>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="font-serif text-[30px]">{t.answers.flatTitle}</h3>
              <ul className="mt-4 space-y-3 text-[16px] leading-[1.75] text-foreground/85">
                {t.answers.flatPoints.map((x) => (
                  <li key={x} className="flex gap-3"><Check className="mt-1.5 size-4 shrink-0 text-forest" />{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[30px]">{t.answers.edgeTitle}</h3>
              <p className="mt-4 text-[16px] leading-[1.75] text-foreground/85">{t.answers.edgeCopy}</p>
            </div>
            <p className="border-l-2 border-champagne pl-6 font-serif text-[24px] leading-[1.45] text-ink">{t.answers.quote}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
