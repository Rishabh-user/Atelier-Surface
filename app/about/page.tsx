import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { contact } from "@/content/surfaces";

export const metadata: Metadata = {
  title: "Porcelain Slab Distributor in Georgia",
  description:
    "Premium surface distributor in Atlanta, supplying FLORIM porcelain slabs to Georgia designers, fabricators, showrooms, builders and homeowners.",
};

const facts = [
  { n: "63″ × 126″", l: "Full slab size (160 × 320 cm)" },
  { n: "12 mm", l: "Thickness, mesh-backed" },
  { n: "55 sq ft", l: "Usable surface per slab" },
  { n: "28", l: "Designs in 34 product codes" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="Atelier Surfaces · Atlanta"
        title={
          <>
            Italian porcelain. <em className="text-forest">Local support.</em>
          </>
        }
        lead="Atelier Surfaces is the Atlanta home of Florim Stone large-format porcelain slabs, made in Italy, for kitchens, baths, fireplaces, interior walls, bars and more."
        image={{ src: "/img/florim-italy.jpg", alt: "Florim production site in Italy" }}
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">Our approach</p>
            <h2 className="display-h2">A surface sets the character of a space.</h2>
          </div>
          <div className="space-y-6 text-[17px] leading-[1.8] text-foreground/85">
            <p>
              We curate a focused range of Florim Stone designs, each with a real story behind it: a quarry, a valley, a
              city. That makes selection easier for designers and more meaningful for homeowners.
            </p>
            <p>
              For the trade we offer samples, project pricing and hands-on coordination, from first drawing to material
              handoff. For homeowners we offer a slab yard where you can see the exact slab before it is cut.
            </p>
            <p>
              Because the slabs are large, light and non-porous, they open up what a surface can do: fewer seams on an
              island, a continuous feature wall, a fireplace in a single piece.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Distribution in Georgia</p>
          <h2 className="display-h2 mb-6 max-w-[22ch]">Supply, product knowledge and support, close to your project.</h2>
          <p className="mb-12 max-w-[68ch] text-[17px] leading-[1.8] text-foreground/85">
            Based in Atlanta, we supply architects and interior designers, countertop fabricators, kitchen and bath showrooms,
            builders and developers, remodeling contractors and homeowners.
          </p>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {[
              { t: "Local supply", c: "Samples, slab quotes and availability checks from an Atlanta team, with material handoff coordinated with you.", h: "/contact?topic=inventory", l: "Check availability" },
              { t: "Product expertise", c: "Guidance on designs, finishes, specifications and applications, backed by the manufacturer's documentation.", h: "/resources", l: "Technical resources" },
              { t: "Professional support", c: "Project consultation and coordination for the trade, from first drawing to material handoff.", h: "/trade", l: "For the trade" },
            ].map((x) => (
              <li key={x.t} className="flex flex-col items-start bg-off-white p-8">
                <h3 className="font-serif text-[30px] leading-tight">{x.t}</h3>
                <p className="mb-6 mt-4 text-[15px] leading-[1.75] text-foreground/85">{x.c}</p>
                <Link href={x.h} className="text-link mt-auto text-ink">{x.l}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-forest-deep px-[var(--edge)] py-20 text-off-white">
        <dl className="mx-auto grid max-w-[1440px] gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.l} className="bg-forest-deep p-8">
              <dt className="font-serif text-[clamp(36px,3.6vw,54px)] leading-none">{f.n}</dt>
              <dd className="eyebrow mt-4 text-champagne">{f.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">Visit the slab yard</p>
            <h2 className="display-h2">See the slab before it is cut.</h2>
            <address className="mt-8 border-l border-champagne pl-6 text-[17px] not-italic leading-[1.8] text-ink">
              Atelier Surfaces
              <br />
              {contact.address}
              <br />
              <a href={contact.phoneHref} className="hover:underline">{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
            </address>
          </div>
          <div className="flex flex-col items-start gap-6">
            <p className="max-w-[48ch] text-[17px] leading-[1.8] text-foreground/85">
              Call ahead and we will have your shortlisted designs ready. Bring drawings, elevations or inspiration, and we
              will help shape a precise specification.
            </p>
            <Link href="/contact?topic=visit" className={buttonVariants({ size: "lg" })}>
              Plan a visit <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
