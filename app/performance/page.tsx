import type { Metadata } from "next";
import { Check, Droplets, Flame, Leaf, Scaling, ShieldCheck, Sun } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Performance",
  description:
    "Why Florim Stone porcelain performs: heat, stain and scratch resistance, 0.08% water absorption, UV stability and one-third the weight of 3 cm stone.",
};

const benefits = [
  { icon: Flame, t: "Hot pans welcome", c: "Fired above 2,100°F and thermal-shock resistant. Tested with no visible change up to 356°F (EN 12722)." },
  { icon: Droplets, t: "Never needs sealing", c: "Water absorption of only 0.08%: wine, coffee, oil and lemon wipe off. No yearly sealing like granite." },
  { icon: ShieldCheck, t: "Scratch resistant", c: "Class A scratch resistance (EN 15186). Everyday utensils won't mark it; use a cutting board for knives." },
  { icon: Sun, t: "Indoors and outdoors", c: "UV-stable: colors don't fade or yellow in sunlight, so it works for outdoor kitchens." },
  { icon: Leaf, t: "Food safe & hygienic", c: "No resins or binders. Non-porous, so bacteria and mold have nowhere to grow." },
  { icon: Scaling, t: "Light and large", c: "About one-third the weight of 3 cm stone, in 63″ × 126″ slabs for fewer seams." },
];

const numbers = [
  { n: "53", u: "N/mm²", l: "Flexural strength", c: "Higher than Neolith 12 mm (> 45 N/mm²)" },
  { n: "5,500", u: "N", l: "Breaking strength", c: "ISO 10545-4" },
  { n: "0.91", u: "", l: "Impact rebound", c: "Steel-ball test with no surface damage (ISO 10545-5)" },
  { n: "Class A", u: "", l: "Scratch resistance", c: "UNI EN 15186" },
];

const compare = {
  head: ["", "Florim Stone porcelain", "Engineered quartz", "Granite"],
  rows: [
    ["Hot pans", "Heat resistant; no resin to scorch", "Resin binder can scorch or discolor; trivets needed", "Heat tolerant"],
    ["Stains & sealing", "0.08% absorption; never sealed", "Non-porous; no sealing", "Porous; needs periodic sealing"],
    ["Scratches", "Class A scratch resistance", "Good, but can scratch", "Very good"],
    ["Sunlight / outdoor", "UV-stable; indoor & outdoor", "Can fade or yellow; indoor only", "UV-stable; outdoor OK"],
    ["Weight", "6.1 lb/sq ft (½″)", "≈ 20 lb/sq ft (3 cm)", "≈ 18 lb/sq ft (3 cm)"],
    ["Food contact", "No resins; non-porous", "Non-porous; contains resin", "Porous if not sealed"],
    ["Edge chips", "Needs an eased or mitered edge; a repair may show", "Edges can chip; repairs blend well", "Edges can chip; repairs blend well"],
  ],
};

export default function PerformancePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Performance" }]}
        eyebrow="Made in Florim"
        title={
          <>
            Beauty engineered for <em className="text-forest">real life.</em>
          </>
        }
        lead="Large-format porcelain creates visual continuity with fewer joints, while delivering exceptional resistance to heat, stains, scratches, UV exposure and daily wear."
        image={{ src: "/hero/black-white-marble-basin.jpg", alt: "Black-veined white porcelain worktop with a sculpted basin" }}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">In the kitchen</p>
          <h2 className="display-h2 mb-14 max-w-[20ch]">Why homeowners love it.</h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li key={b.t} className="bg-off-white p-8 lg:p-10">
                <b.icon className="size-7 text-forest" strokeWidth={1.25} aria-hidden="true" />
                <h3 className="mt-8 font-serif text-[30px] leading-none">{b.t}</h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-foreground/85">{b.c}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-forest-deep text-off-white">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-champagne">The numbers</p>
          <h2 className="display-h2 mb-14 max-w-[20ch] !text-off-white">How hard and strong is it?</h2>
          <ul className="grid gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {numbers.map((n) => (
              <li key={n.l} className="bg-forest-deep p-8">
                <p className="font-serif text-[clamp(44px,4.4vw,68px)] leading-none">
                  {n.n}
                  {n.u && <span className="ml-2 text-[0.4em] text-champagne">{n.u}</span>}
                </p>
                <p className="eyebrow mt-4 text-champagne">{n.l}</p>
                <p className="mt-3 text-[14px] leading-[1.65] text-off-white/70">{n.c}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[78ch] text-[15px] leading-[1.8] text-off-white/75">
            On the Mohs scale, dense porcelain typically rates 6–8, granite 6–7 and engineered quartz 5–7. Porcelain&apos;s
            surface is as hard as or harder than both, but like any hard, glass-like material it is brittle at sharp edges
            and corners. Florim rates scratch resistance by EN 15186 rather than publishing a Mohs value.
          </p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Side by side</p>
          <h2 className="display-h2 mb-12 max-w-[22ch]">Florim Stone vs. quartz and granite.</h2>
          <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-sage md:hidden">Swipe sideways to compare →</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-ink">
                  {compare.head.map((h, i) => (
                    <th key={i} scope="col" className={`px-4 py-4 font-serif text-[22px] font-medium ${i === 1 ? "bg-forest text-off-white" : "text-ink"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-line align-top">
                    <th scope="row" className="eyebrow px-4 py-5 text-sage">{r[0]}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i} className={`px-4 py-5 leading-[1.6] ${i === 0 ? "bg-off-white font-medium text-ink" : "text-foreground/80"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[80ch] text-[12px] leading-[1.7] text-sage">
            Quartz and granite values are typical for the material category; individual brands vary. Florim values are
            from the FLORIM stone US Technical Manual.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-4 text-sage">Honest answers</p>
            <h2 className="display-h2">&ldquo;What if I drop a pan on it?&rdquo;</h2>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="font-serif text-[30px]">On the flat surface</h3>
              <ul className="mt-4 space-y-3 text-[16px] leading-[1.75] text-foreground/85">
                {[
                  "In Florim's steel-ball drop test, the ball bounced back with no surface damage.",
                  "A pan slipping from a few inches onto a fully bonded countertop is normally not a problem.",
                  "Risk rises with weight and height: a heavy cast-iron pan from shoulder height carries far more force.",
                ].map((t) => (
                  <li key={t} className="flex gap-3"><Check className="mt-1.5 size-4 shrink-0 text-forest" />{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[30px]">On an edge or corner</h3>
              <p className="mt-4 text-[16px] leading-[1.75] text-foreground/85">
                Edges and corners are the weak point of every stone countertop: porcelain, quartz and granite. A heavy pan
                landing on a sharp corner can chip it, so we recommend an eased or chamfered edge, or a mitered edge, full
                bonding to the cabinet base, and supports for larger overhangs.
              </p>
            </div>
            <p className="border-l-2 border-champagne pl-6 font-serif text-[24px] leading-[1.45] text-ink">
              It handles hot pans, spills and daily cooking without sealing. Like any stone, the edges need care, so we
              build them to resist chips.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
