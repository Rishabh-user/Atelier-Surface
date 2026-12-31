import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { buttonVariants } from "@/components/ui/button";
import { getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("trade");
  return { title: seo.title, description: seo.description };
}

export default async function TradePage() {
  const t = await getPage("trade");
  return (
    <>
      <PageHero
        panels={await getBanner("/trade")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={t.hero.primary.href} className={buttonVariants({ size: "lg" })}>
            {t.hero.primary.label} <ArrowRight />
          </Link>
          <Link href={t.hero.secondary.href} className="text-link text-ink">{t.hero.secondary.label}</Link>
        </div>
      </PageHero>

      <nav aria-label="Trade actions" className="border-b border-line bg-ivory">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-10 gap-y-3 px-[var(--gutter)] py-6 text-[14px]">
          {t.actions.map((a, i) => (
            <li key={i}><Link href={a.href} className="text-link text-ink">{a.label}</Link></li>
          ))}
        </ul>
      </nav>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.services.eyebrow}</p>
          <h2 className="display-h2 mb-14 max-w-[20ch]">{t.services.title}</h2>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.services.items.map((s, i) => (
              <li key={i} className="bg-off-white p-8">
                <p className="font-serif text-[40px] leading-none text-champagne">{s.number}</p>
                <h3 className="mt-8 font-serif text-[28px] leading-none">{s.title}</h3>
                <p className="mt-4 text-[14px] leading-[1.75] text-foreground/85">{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-forest text-off-white">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-champagne">{t.referral.eyebrow}</p>
            <h2 className="display-h2 !text-off-white">{t.referral.title}</h2>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.75] text-off-white/80">{t.referral.copy}</p>
            <dl className="mt-10 grid max-w-[460px] grid-cols-2 gap-px bg-off-white/20">
              {t.referral.fees.map((f, i) => (
                <div key={i} className={i % 2 ? "bg-forest py-6 pl-6" : "bg-forest py-6 pr-4"}>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-champagne">{f.label}</dt>
                  <dd className="mt-2 font-serif text-[56px] leading-none">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] leading-[1.7] text-off-white/70">{t.referral.note}</p>
          </div>
          <ol className="divide-y divide-off-white/20 border-y border-off-white/20">
            {t.referral.steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[56px_1fr] gap-4 py-7">
                <span className="font-serif text-[32px] leading-none text-champagne">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[28px] leading-none !text-off-white">{s.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-off-white/75">{s.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">{t.story.eyebrow}</p>
            <h2 className="display-h2">{t.story.title}</h2>
          </div>
          <ul className="space-y-6 text-[16px] leading-[1.75] text-foreground/85">
            {t.story.points.map((p, i) => (
              <li key={i}><strong className="font-medium text-ink">{p.heading}</strong> {p.text}</li>
            ))}
            <li><Link href={t.story.link.href} className="text-link text-ink">{t.story.link.label} <ArrowRight className="size-4" /></Link></li>
          </ul>
        </div>
      </section>
      <CtaBand title={t.cta.title} copy={t.cta.copy} />
    </>
  );
}
