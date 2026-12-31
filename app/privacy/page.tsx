import type { Metadata } from "next";

import LinkedText from "@/components/site/LinkedText";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { formsDeliveredByServer } from "@/content/integrations";
import { getBanner, getPage, getSettings } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("privacy");
  return { title: seo.title, description: seo.description };
}

export default async function PrivacyPage() {
  const t = await getPage("privacy");
  const { contact } = await getSettings();
  const fill = (text: string) => text.replaceAll("{email}", contact.email).replaceAll("{address}", contact.address);
  const sections = [
    { heading: t.forms.heading, body: formsDeliveredByServer ? t.forms.bodyWithService : t.forms.bodyWithEmailApp },
    ...t.sections,
  ];

  return (
    <>
      <PageHero
        panels={await getBanner("/privacy")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[13px] uppercase tracking-[0.16em] text-sage">{t.note}</p>
          {sections.map((s, i) => (
            <div key={i} className="mt-10">
              <h2 className="font-serif text-[30px] leading-tight text-ink">{s.heading}</h2>
              {fill(s.body).split(/\r?\n\s*\n/).map((p, j) => (
                <p key={j} className="mt-3 text-[16px] leading-[1.8] text-foreground/85"><LinkedText text={p} /></p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
