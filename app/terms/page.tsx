import type { Metadata } from "next";

import PageHero from "@/components/site/PageHero";
import { contact } from "@/content/surfaces";

// DRAFT placeholder: needs the client's wording and legal review before launch.
export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the Atelier Surfaces website and requesting quotes, samples and trade accounts.",
};

const sections = [
  { h: "Product information", p: "Photos, colors and specifications are a guide. Slabs can differ from what a screen shows, so ask for a sample before you specify." },
  { h: "Quotes and availability", p: "Sending a request does not create an order. Pricing, availability and delivery are confirmed in writing for each project." },
  { h: "Trade accounts", p: "Trade accounts are approved by Atelier Surfaces. Account pricing is confidential to the account holder." },
  { h: "Trademarks and photography", p: "Brand names and product photography belong to their owners." },
  { h: "Contact", p: `Questions about these terms: ${contact.email}.` },
];

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Terms of Use" }]} eyebrow="Using this website" title="Terms of use" lead="How this website and its request forms work." />
      <section className="section-pad">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[13px] uppercase tracking-[0.16em] text-sage">Draft, pending legal review</p>
          {sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="font-serif text-[30px] leading-tight text-ink">{s.h}</h2>
              <p className="mt-3 text-[16px] leading-[1.8] text-foreground/85">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
