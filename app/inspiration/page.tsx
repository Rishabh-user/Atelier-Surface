import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPage("inspiration");
  return { title: t.seo.title, description: t.seo.description };
}

export default async function InspirationPage() {
  const t = await getPage("inspiration");
  return (
    <>
      <PageHero
        panels={await getBanner("/inspiration")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.gallery.shots.map((s, i) => (
            <li key={`${s.src}-${i}`}>
              <Link href={s.href} className="group relative block aspect-[4/3] overflow-hidden bg-sand">
                {s.src && <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 pt-16 font-serif text-[24px] text-off-white">{s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-[1440px] text-[12px] text-sage">{t.gallery.credit}</p>
      </section>
      <CtaBand title={t.cta.title} copy={t.cta.copy} />
    </>
  );
}
