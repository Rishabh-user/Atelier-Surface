import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Wholesale Porcelain Countertops for the Trade",
  description:
    "Trade supply of porcelain countertop slabs in Atlanta for fabricators, designers, showrooms, builders and remodelers: accounts, samples, quotes and support.",
};

const services = [
  { n: "01", t: "Material curation", c: "Compare colors, movement, finish and application with someone who knows the full range." },
  { n: "02", t: "Samples and displays", c: "Tools that help clients make confident selections, from samples to slab-yard viewings." },
  { n: "03", t: "Project pricing", c: "Responsive quoting for residential and commercial work, tied to your drawings and slab count." },
  { n: "04", t: "Local coordination", c: "Atlanta-based support from concept through material handoff." },
];

const steps = [
  { t: "Specify the material", c: "Eligible referrers are designers, architects, builders and remodelers who belong to NARI or another professional association. Showroom-employed designers need written employer approval." },
  { t: "Register the project", c: "Ask the fabricator to list your name and the project on its purchase order to Atelier Surfaces, with at least two Florim Stone slabs on the order." },
  { t: "Receive payment", c: "Atelier Surfaces pays the registered referrer after the fabricator's invoice is paid in full. Submit a W-9 before payment." },
];

export default function TradePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Trade Program" }]}
        eyebrow="Designers · Architects · Builders · Fabricators"
        title={
          <>
            Your local <em className="text-forest">surface partner.</em>
          </>
        }
        lead="Bring us your drawings, elevations or inspiration and we will help shape a precise surface specification, then see it through to handoff."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/trade/apply" className={buttonVariants({ size: "lg" })}>
            Apply for a trade account <ArrowRight />
          </Link>
          <Link href="/collection" className="text-link text-ink">Browse the collection</Link>
        </div>
      </PageHero>

      <nav aria-label="Trade actions" className="border-b border-line bg-ivory">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-10 gap-y-3 px-[var(--gutter)] py-6 text-[14px]">
          {[
            ["Request samples", "/contact?topic=samples"],
            ["Product inquiry", "/contact?topic=product"],
            ["Request a quote", "/contact?topic=quote"],
            ["Request trade pricing", "/contact?topic=trade"],
            ["For fabricators", "/trade/fabricators"],
            ["For designers & architects", "/trade/designers-architects"],
            ["For showrooms", "/trade/showrooms"],
            ["Check inventory", "/contact?topic=inventory"],
            ["Book a consultation", "/contact?topic=consultation"],
            ["Technical documents", "/resources"],
          ].map(([l, h]) => (
            <li key={h}><Link href={h} className="text-link text-ink">{l}</Link></li>
          ))}
        </ul>
      </nav>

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
            <p className="eyebrow mb-4 text-champagne">Trade referral program</p>
            <h2 className="display-h2 !text-off-white">Specify it. Get rewarded.</h2>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.75] text-off-white/80">
              Referral fees for qualifying Florim Stone specifications, paid to the designer, architect, builder or remodeler who registers the project.
            </p>
            <dl className="mt-10 grid max-w-[460px] grid-cols-2 gap-px bg-off-white/20">
              <div className="bg-forest py-6 pr-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-champagne">Per qualifying slab</dt>
                <dd className="mt-2 font-serif text-[56px] leading-none">$200</dd>
              </div>
              <div className="bg-forest py-6 pl-6">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-champagne">Qualifying two-slab project</dt>
                <dd className="mt-2 font-serif text-[56px] leading-none">$400</dd>
              </div>
            </dl>
            <p className="mt-6 text-[13px] leading-[1.7] text-off-white/70">Minimum of two qualifying slabs per project.</p>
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
        copy="Request samples and trade pricing, visit our slab yard to select slabs, and name the designer or builder on your PO."
      />
    </>
  );
}
