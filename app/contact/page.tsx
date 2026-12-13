import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import ContactForm from "@/components/site/ContactForm";
import PageHero from "@/components/site/PageHero";
import { contact } from "@/content/surfaces";

export const metadata: Metadata = {
  title: "Contact & Request Samples",
  description: "Request Florim Stone samples, open a trade account or plan a visit to the Atelier Surfaces slab yard in Atlanta.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Request samples · Trade · Visit"
        title={
          <>
            Let&apos;s talk <em className="text-forest">surfaces.</em>
          </>
        }
        lead="Tell us about your project and we will arrange samples, the current price list or a visit to our slab yard."
        image={{ src: "/img/kitchen-worktop.jpg", alt: "Stone-effect porcelain kitchen worktop with hob and tap" }}
      />
      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <Suspense fallback={<div className="min-h-[520px]" aria-hidden="true" />}>
            <ContactForm />
          </Suspense>

          <aside className="space-y-10 lg:border-l lg:border-line lg:pl-16">
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><MapPin className="size-4 text-forest" aria-hidden="true" /> Slab yard</p>
              <address className="font-serif text-[26px] not-italic leading-[1.3] text-ink">
                Atelier Surfaces
                <br />
                {contact.address}
              </address>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Phone className="size-4 text-forest" aria-hidden="true" /> Call</p>
              <a href={contact.phoneHref} className="font-serif text-[26px] text-ink hover:underline">{contact.phone}</a>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Mail className="size-4 text-forest" aria-hidden="true" /> Email</p>
              <a href={`mailto:${contact.email}`} className="break-all font-serif text-[24px] text-ink hover:underline">{contact.email}</a>
            </div>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2 text-sage"><Clock className="size-4 text-forest" aria-hidden="true" /> Visiting</p>
              <p className="text-[15px] leading-[1.7] text-foreground/85">
                Slab selection is by appointment. Tell us what you are working on and we will have your shortlisted
                designs ready.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
