import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getApplications, getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("applications");
  return { title: seo.title, description: seo.description };
}

export default async function ApplicationsPage() {
  const t = await getPage("applications");
  const guides = await getApplications();
  return (
    <>
      <PageHero
        panels={await getBanner("/applications")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />

      <nav aria-label="Application guides" className="border-b border-line bg-ivory">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-10 gap-y-3 px-[var(--gutter)] py-6 text-[14px]">
          {guides.map((a) => (
            <li key={a.slug}><Link href={`/applications/${a.slug}`} className="text-link text-ink">{a.name}</Link></li>
          ))}
        </ul>
      </nav>

      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {t.uses.map((a, i) => (
            <li key={i}>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                {a.image && (
                  <Image
                    src={a.image}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] hover:scale-105"
                    style={{ objectPosition: a.position || "50% 50%" }}
                  />
                )}
              </div>
              <h2 className="mt-6 font-serif text-[32px] leading-none">{a.title}</h2>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.75] text-foreground/85">{a.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">{t.fabrication.eyebrow}</p>
            <h2 className="display-h2">{t.fabrication.title}</h2>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.75] text-foreground/85">{t.fabrication.copy}</p>
          </div>
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {t.fabrication.tips.map((tip, i) => (
              <div key={i} className="bg-ivory p-7">
                <dt className="font-serif text-[28px] leading-none">{tip.title}</dt>
                <dd className="mt-4 text-[14px] leading-[1.75] text-foreground/85">{tip.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
