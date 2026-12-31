import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { buttonVariants } from "@/components/ui/button";
import { getBanner, getPage, getSettings } from "@/lib/cms/data";
import { telHref } from "@/lib/cms/phone";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPage("about");
  return { title: t.seo.title, description: t.seo.description };
}

export default async function AboutPage() {
  const t = await getPage("about");
  const { contact } = await getSettings();
  return (
    <>
      <PageHero
        panels={await getBanner("/about")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">{t.approach.eyebrow}</p>
            <h2 className="display-h2"><Rich text={t.approach.title} /></h2>
          </div>
          <div className="space-y-6 text-[17px] leading-[1.8] text-foreground/85">
            {t.approach.paragraphs.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.distribution.eyebrow}</p>
          <h2 className="display-h2 mb-6 max-w-[22ch]"><Rich text={t.distribution.title} /></h2>
          <p className="mb-12 max-w-[68ch] text-[17px] leading-[1.8] text-foreground/85">{t.distribution.intro}</p>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {t.distribution.items.map((x) => (
              <li key={x.title} className="flex flex-col items-start bg-off-white p-8">
                <h3 className="font-serif text-[30px] leading-tight">{x.title}</h3>
                <p className="mb-6 mt-4 text-[15px] leading-[1.75] text-foreground/85">{x.copy}</p>
                <Link href={x.href} className="text-link mt-auto text-ink">{x.link}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-forest-deep px-[var(--edge)] py-20 text-off-white">
        <dl className="mx-auto grid max-w-[1440px] gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {t.facts.items.map((f) => (
            <div key={f.label} className="bg-forest-deep p-8">
              <dt className="font-serif text-[clamp(36px,3.6vw,54px)] leading-none">{f.value}</dt>
              <dd className="eyebrow mt-4 text-champagne">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">{t.visit.eyebrow}</p>
            <h2 className="display-h2"><Rich text={t.visit.title} /></h2>
            <address className="mt-8 border-l border-champagne pl-6 text-[17px] not-italic leading-[1.8] text-ink">
              Atelier Surfaces
              <br />
              {contact.address}
              <br />
              <a href={telHref(contact.phone)} className="hover:underline">{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
            </address>
          </div>
          <div className="flex flex-col items-start gap-6">
            <p className="max-w-[48ch] text-[17px] leading-[1.8] text-foreground/85">{t.visit.copy}</p>
            <Link href={t.visit.button.href} className={buttonVariants({ size: "lg" })}>
              {t.visit.button.label} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
