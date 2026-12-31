import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import ContactForm from "@/components/site/ContactForm";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getPage, getSettings } from "@/lib/cms/data";
import { telHref } from "@/lib/cms/phone";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("contact");
  return { title: seo.title, description: seo.description };
}

export default async function ContactPage() {
  const t = await getPage("contact");
  const { contact } = await getSettings();
  return (
    <>
      <PageHero
        panels={await getBanner("/contact")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />
      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <Suspense fallback={<div className="min-h-[520px]" aria-hidden="true" />}>
            <ContactForm />
          </Suspense>

          <aside className="space-y-10 lg:border-l lg:border-line lg:pl-16">
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><MapPin className="size-4 text-forest" aria-hidden="true" /> {t.details.yardLabel}</p>
              <address className="font-serif text-[26px] not-italic leading-[1.3] text-ink">
                {t.details.company}
                <br />
                {contact.address}
              </address>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Phone className="size-4 text-forest" aria-hidden="true" /> {t.details.phoneLabel}</p>
              <a href={telHref(contact.phone)} className="font-serif text-[26px] text-ink hover:underline">{contact.phone}</a>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Mail className="size-4 text-forest" aria-hidden="true" /> {t.details.emailLabel}</p>
              <a href={`mailto:${contact.email}`} className="break-all font-serif text-[24px] text-ink hover:underline">{contact.email}</a>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Clock className="size-4 text-forest" aria-hidden="true" /> {t.details.visitLabel}</p>
              <p className="text-[15px] leading-[1.7] text-foreground/85">{t.details.visitText}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
