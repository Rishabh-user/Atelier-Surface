import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Trade Program",
  description:
    "Atelier Surfaces supports designers, architects, builders and fabricators with Florim Stone curation, samples, project pricing and Atlanta-based coordination.",
};

const services = [
  { n: "01", t: "Material curation", c: "Compare colors, movement, finish and application with someone who knows the full range." },
  { n: "02", t: "Samples and displays", c: "Tools that help clients make confident selections, from samples to slab-yard viewings." },
  { n: "03", t: "Project pricing", c: "Responsive quoting for residential and commercial work, tied to your drawings and slab count." },
  { n: "04", t: "Local coordination", c: "Atlanta-based support from concept through material handoff." },
];

const steps = [
  { t: "Specify", c: "A designer, architect, builder or remodeler (including professional association members) specifies Florim Stone for the project." },
  { t: "Order", c: "The fabricator orders the slabs from Atelier Surfaces. The PO names the referrer and the project." },
  { t: "Qualify", c: "The homeowner pays at or above the program's minimum slab price, and the project meets the minimum slab count." },
  { t: "Get rewarded", c: "Atelier Surfaces pays the SPIFF to the specifier once the order qualifies." },
];

export default function TradePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Trade Program" }]}
        eyebrow="Designers · Architects · Builders · Fabricators"
        title={
          <>
            Your local Florim <em className="text-forest">surface partner.</em>
          </>
        }
        lead="Bring us your drawings, elevations or inspiration and we will help shape a precise surface specification, then see it through to handoff."
        image={{ src: "/img/kitchen-island.jpg", alt: "Stone-effect porcelain kitchen island in a contemporary kitchen" }}
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contact?topic=trade" className={buttonVariants({ size: "lg" })}>
            Open a trade conversation <ArrowRight />
          </Link>
          <Link href="/collection" className="text-link text-ink">Browse the collection</Link>
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">What we provide</p>
          <h2 className="display-h2 mb-14 max-w-[20ch]">Support at every stage.</h2>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.n} className="bg-off-white p-8">
                <p className="font-serif text-[40px] leading-none text-champagne">{s.n}</p>
                <h3 className="mt-8 font-serif text-[28px] leading-none">{s.t}</h3>
                <p className="mt-4 text-[14px] leading-[1.75] text-foreground/85">{s.c}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-forest text-off-white">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-champagne">Designer &amp; builder SPIFF</p>
            <h2 className="display-h2 !text-off-white">Specify it. Get rewarded.</h2>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.75] text-off-white/80">
              Specifiers who bring Florim Stone to a project are rewarded per slab. Ask us for the current program terms
              and amounts.
            </p>
          </div>
          <ol className="divide-y divide-off-white/20 border-y border-off-white/20">
            {steps.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[56px_1fr] gap-4 py-7">
                <span className="font-serif text-[32px] leading-none text-champagne">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[28px] leading-none !text-off-white">{s.t}</h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-off-white/75">{s.c}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">Selling the story</p>
            <h2 className="display-h2">Every slab has a birthplace. Tell it.</h2>
          </div>
          <ul className="space-y-6 text-[16px] leading-[1.75] text-foreground/85">
            <li><strong className="font-medium text-ink">Lead with the place.</strong> Verona, the Apuan Alps, Matera, Agra. A place makes the slab memorable.</li>
            <li><strong className="font-medium text-ink">Translate the name.</strong> Names such as Fior di pesco, Arena and Marfil open conversations.</li>
            <li><strong className="font-medium text-ink">Stay accurate.</strong> Use the basis tag: &ldquo;inspired by&rdquo; only when Florim says so.</li>
            <li><Link href="/design-origins" className="text-link text-ink">Explore design origins <ArrowRight className="size-4" /></Link></li>
          </ul>
        </div>
      </section>
      <CtaBand
        title="Open a trade account."
        copy="Request samples and the current price list, visit our slab yard to select slabs, and name the designer or builder on your PO."
      />
    </>
  );
}
