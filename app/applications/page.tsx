import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { applicationPages } from "@/content/applications";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Florim Stone porcelain slabs for kitchens, baths, fireplaces, interior walls, bars, furniture, floors and exterior applications.",
};

const apps = [
  { t: "Kitchens & islands", c: "Countertops, waterfall islands and backsplashes. One 63″ × 126″ slab covers most islands without a seam.", img: "/img/kitchen-island.jpg", alt: "Stone-effect porcelain island in a modern kitchen", pos: "50% 60%" },
  { t: "Worktops & basins", c: "Integrated sinks and thin 12 mm worktops in a non-porous surface that never needs sealing.", img: "/img/kitchen-worktop.jpg", alt: "Porcelain worktop with integrated sink and hob", pos: "50% 50%" },
  { t: "Baths & showers", c: "Vanity tops, basins, shower walls and surrounds with a heat- and stain-resistant face.", img: "/img/bath-basin.jpg", alt: "Green marble-effect porcelain bathroom basin", pos: "50% 50%" },
  { t: "Walls & fireplaces", c: "Feature walls, cladding and fireplace surrounds in large format, with far fewer joints than tile.", img: "/hero/kitchen-marble-wall.jpg", alt: "Marble-effect porcelain feature wall", pos: "70% 40%" },
  { t: "Bars, tables & furniture", c: "Tabletops, bar fronts and furnishing accessories in a light, durable surface.", img: "/img/marble-table.jpg", alt: "Marble-effect porcelain dining table", pos: "50% 50%" },
  { t: "Façades & outdoors", c: "UV-stable color that does not fade or yellow, for outdoor kitchens and façade applications.", img: "/img/facade.jpg", alt: "Porcelain façade cladding on a building", pos: "50% 40%" },
];

const tips = [
  { t: "Edges", c: "Minimum 1/16″ bevel or round on all edges; about ⅛″ chamfer or bullnose on exposed edges. Seal exposed edges after cutting." },
  { t: "Overhangs", c: "Up to 6″ unsupported. 6–12″ needs supports tied to the cabinets every 24″. No overhang with a cut-out within 6″ of the edge." },
  { t: "Cut-outs & holes", c: "Holes at least 2″ from the edge; inside corner radius at least 3/16″. Add 4″ reinforcement strips around sink cut-outs." },
  { t: "Install & handling", c: "Bond on a 24″ grid with continuous silicone. Lift by the edges, never with steel cables or chains. Join miters with same-color epoxy." },
];

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Applications" }]}
        eyebrow="Kitchens, baths, fireplaces, walls & more"
        title={
          <>
            One surface, <em className="text-forest">every room.</em>
          </>
        }
        lead="From a sculptural kitchen island to an uninterrupted feature wall, 12 mm porcelain slabs bring material depth to residential and commercial interiors."
        image={{ src: "/hero/kitchen-marble-wall.jpg", alt: "Kitchen with a veined marble-effect porcelain wall and island" }}
      />

      <nav aria-label="Application guides" className="border-b border-line bg-ivory">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-10 gap-y-3 px-[var(--gutter)] py-6 text-[14px]">
          {applicationPages.map((a) => (
            <li key={a.slug}><Link href={`/applications/${a.slug}`} className="text-link text-ink">{a.name}</Link></li>
          ))}
        </ul>
      </nav>

      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {apps.map((a) => (
            <li key={a.t}>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={a.img}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] hover:scale-105"
                  style={{ objectPosition: a.pos }}
                />
              </div>
              <h2 className="mt-6 font-serif text-[32px] leading-none">{a.t}</h2>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.75] text-foreground/85">{a.c}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">For fabricators</p>
            <h2 className="display-h2">Fabrication tips.</h2>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.75] text-foreground/85">
              From Florim&apos;s technical manual for the 12 mm slab. Ask us for the full guide before you cut.
            </p>
          </div>
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {tips.map((t) => (
              <div key={t.t} className="bg-ivory p-7">
                <dt className="font-serif text-[28px] leading-none">{t.t}</dt>
                <dd className="mt-4 text-[14px] leading-[1.75] text-foreground/85">{t.c}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
