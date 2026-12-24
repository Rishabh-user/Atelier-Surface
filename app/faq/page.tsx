import type { Metadata } from "next";
import { Plus } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Florim Stone porcelain slabs: heat, sealing, scratches, edges, outdoor use, size and fabrication.",
};

const faqs = [
  { q: "Can I put a hot pan on it?", a: "Yes. The slabs are fired above 2,100°F and are thermal-shock resistant, with no visible change tested up to 356°F (EN 12722). A trivet is still recommended as good practice." },
  { q: "Does it need to be sealed?", a: "No. Water absorption is only 0.08%, so wine, coffee, oil and lemon wipe off. There is no yearly sealing as with granite. Exposed cut edges should be sealed after fabrication." },
  { q: "Will it scratch?", a: "It has Class A scratch resistance (EN 15186), so everyday utensils won't mark it. Use a cutting board to protect your knives." },
  { q: "What if I drop a pan on it?", a: "On a flat, fully bonded surface a pan landing from a few inches is normally not a problem. Edges and corners are the weak point of every stone countertop, so we recommend an eased, chamfered or mitered edge." },
  { q: "Can I use it outdoors?", a: "Yes. It is UV-stable, so color doesn't fade or yellow in sunlight, which makes it suitable for outdoor kitchens and façade applications." },
  { q: "How big are the slabs and how thick?", a: "Slabs are 160 × 320 cm (63″ × 126″), 12 mm (½″) thick and mesh-backed, with about 55 sq ft of usable surface. One slab covers most islands without a seam, and you can build up the edge with a miter for a thicker look." },
  { q: "How heavy is it?", a: "About 6.1 lb per square foot, roughly one-third the weight of 3 cm granite or quartz." },
  { q: "What finishes are available?", a: "Glossy Mirror, Matte, Matte Silk and Matte Leather. Not every design is offered in every finish: each design page lists its finishes and product codes." },
  { q: "Is it food safe?", a: "Yes. There are no resins or binders, and the surface is non-porous, so bacteria and mold have nowhere to grow." },
  { q: "How do I get samples or pricing?", a: "Send us a request and we will arrange samples and the current price list. Trade customers can also select slabs at our Atlanta slab yard." },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="Questions, answered"
        title={
          <>
            Good to <em className="text-forest">know.</em>
          </>
        }
        lead="Straight answers about how Florim Stone performs, how it is fabricated and how to get started."
        image={{ src: "/img/interior-stairs.jpg", alt: "Interior with stone-effect porcelain wall and floor" }}
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[960px]">
          <ul className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <li key={f.q}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[26px] leading-tight text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="size-5 shrink-0 text-forest transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="mt-4 max-w-[70ch] text-[16px] leading-[1.8] text-foreground/85">{f.a}</p>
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
