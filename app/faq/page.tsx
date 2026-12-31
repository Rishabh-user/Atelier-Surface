import type { Metadata } from "next";
import { Plus } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/site/JsonLd";
import LinkedText, { plainText } from "@/components/site/LinkedText";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("faq");
  return { title: seo.title, description: seo.description };
}

export default async function FaqPage() {
  const t = await getPage("faq");
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: t.questions.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })) }} />
      <PageHero
        panels={await getBanner("/faq")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[960px]">
          <ul className="divide-y divide-line border-y border-line">
            {t.questions.map((f, i) => (
              <li key={i}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[26px] leading-tight text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="size-5 shrink-0 text-forest transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="mt-4 max-w-[70ch] text-[16px] leading-[1.8] text-foreground/85"><LinkedText text={f.a} /></p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
