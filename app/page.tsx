import { ArrowRight, Flame, Droplets, ShieldCheck, Weight } from "lucide-react";

import HeroSlider from "@/components/site/HeroSlider";
import Link from "next/link";
import MaterialLibrary from "@/components/site/MaterialLibrary";
import Reveal from "@/components/site/Reveal";
import SlabVisual from "@/components/site/SlabVisual";
import { buttonVariants } from "@/components/ui/button";
import { money, priceGroups } from "@/content/pricing";
import { contact, designOrigins, surfaces } from "@/content/surfaces";
import { cn } from "@/lib/utils";

const bySlug = (slug: string) => surfaces.find((s) => s.slug === slug) ?? surfaces[0];

const performance = [
  { icon: Flame, stat: "2,100°F", label: "Fired above", copy: "Thermal-shock resistant. Tested with no visible change up to 356°F (EN 12722)." },
  { icon: Droplets, stat: "0.08%", label: "Water absorption", copy: "Wine, coffee, oil and lemon wipe off. Never needs sealing." },
  { icon: ShieldCheck, stat: "Class A", label: "Scratch resistance", copy: "UNI EN 15186. Everyday utensils will not mark the surface." },
  { icon: Weight, stat: "6.1 lb", label: "Per square foot", copy: "About one-third the weight of 3 cm granite or quartz." },
];

const applications = [
  "Kitchen islands & countertops",
  "Bath & shower walls",
  "Fireplace surrounds",
  "Interior feature walls",
  "Bars & furniture",
  "Floors",
];

const trade = [
  { n: "01", t: "Request samples", c: "Samples and the current price list, sent to your studio or shop." },
  { n: "02", t: "Select your slabs", c: "Visit our Atlanta slab yard and choose the exact slab for the job." },
  { n: "03", t: "Name the specifier", c: "Add the designer or builder to your PO to register the $200-per-slab referral." },
];

export default function Home() {
  const story = bySlug("eternal-gold-a");

  return (
    <>
      <>
        <HeroSlider />

        {/* STATEMENT */}
        <section className="section-pad bg-ivory">
          <Reveal className="mx-auto max-w-[1100px] text-center">
            <p className="eyebrow mb-8 text-sage">Made in Italy · 63″ × 126″</p>
            <p className="font-serif text-[clamp(30px,4vw,56px)] leading-[1.15] text-ink">
              A surface is more than a finish. <em className="text-forest">It sets the character of a space.</em>
            </p>
            <p className="mx-auto mt-8 max-w-[62ch] text-[17px] leading-[1.75] text-foreground/85">
              From a sculptural kitchen island to an uninterrupted feature wall, our curated slabs
              bring material depth to residential and commercial interiors. One slab covers most
              islands without a seam.
            </p>
          </Reveal>
        </section>

        <MaterialLibrary />

        {/* DESIGN ORIGINS */}
        <section id="origins" className="section-pad bg-forest-deep text-off-white">
          <div className="mx-auto max-w-[1440px]">
            <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="eyebrow mb-5 text-champagne">02 / Design origins</p>
                <h2 className="display-h2 max-w-[16ch] !text-off-white">
                  Every slab has <em className="text-champagne">a birthplace.</em>
                </h2>
              </div>
              <p className="max-w-[46ch] text-[16px] leading-[1.75] text-off-white/75">
                Each design is Florim&apos;s interpretation of a natural stone, a place or an idea.
                Knowing that story is what makes a slab more than a surface.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {designOrigins.map((o, i) => {
                const s = bySlug(o.swatch);
                return (
                  <Reveal as="li" key={o.part} delay={i * 80} className="bg-forest-deep">
                    <div className="group h-full">
                      <div className="aspect-[16/10] overflow-hidden md:aspect-[4/3] lg:aspect-[4/5]">
                        <div className="size-full transition-transform duration-[900ms] group-hover:scale-105">
                          <SlabVisual id={`origin-${s.slug}`} image={s.image} palette={s.palette} look={s.look} alt={`${s.name} porcelain slab`} sizes="(min-width:1024px) 20vw, 50vw" />
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="eyebrow text-champagne">Part {o.part} · {o.count} designs</p>
                        <h3 className="mt-3 font-serif text-[27px] leading-[1.1] !text-off-white">{o.title}</h3>
                        <p className="mt-3 text-[13px] leading-[1.65] text-off-white/65">{o.line}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* SLAB STORY */}
        <section className="section-pad bg-off-white">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <Reveal className="aspect-[4/5] overflow-hidden bg-sand">
              <SlabVisual id="story-gold" image={story.image} palette={story.palette} look={story.look} alt="Eternal Gold porcelain slab" sizes="(min-width:1024px) 45vw, 100vw" />
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow mb-5 text-sage">Slab story · Eternal Gold</p>
              <h2 className="display-h2">White marble, threaded with gold.</h2>
              <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.8] text-foreground/85">
                In the marble basins above Carrara, where the Apuan Alps blaze white against the
                Tuscan sky, quarrymen have long prized a rare treasure: white marble threaded with
                gold. That stone, Calacatta Oro, is the spirit behind Eternal Gold, a face of
                Florim&apos;s open-book pair, ready to command a wall, island or fireplace.
              </p>
              <dl className="mt-10 grid max-w-[460px] grid-cols-2 gap-6 border-t border-line pt-6 text-[13px]">
                <div><dt className="eyebrow text-sage">Palette</dt><dd className="mt-1">White, warm gold, taupe</dd></div>
                <div><dt className="eyebrow text-sage">Finish</dt><dd className="mt-1">Glossy · 12 mm</dd></div>
              </dl>
              <Link href="/contact?topic=samples" className="text-link mt-10">Request a sample <ArrowRight className="size-4" /></Link>
            </Reveal>
          </div>
        </section>

        {/* PERFORMANCE */}
        <section id="performance" className="section-pad bg-ivory">
          <div className="mx-auto max-w-[1440px]">
            <Reveal className="max-w-[780px]">
              <p className="eyebrow mb-5 text-sage">03 / Made in Florim</p>
              <h2 className="display-h2">
                Beauty engineered for <em className="text-forest">real life.</em>
              </h2>
              <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.75] text-foreground/85">
                Large-format porcelain creates visual continuity with fewer joints, with exceptional
                resistance to heat, stains and scratches. Hot pans welcome. No yearly sealing.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {performance.map((p, i) => (
                <Reveal as="li" key={p.label} delay={i * 80} className="bg-ivory p-8 lg:p-10">
                  <p.icon className="size-6 text-forest" strokeWidth={1.25} aria-hidden="true" />
                  <p className="mt-8 font-serif text-[clamp(40px,4vw,58px)] leading-none text-ink">{p.stat}</p>
                  <p className="eyebrow mt-3 text-sage">{p.label}</p>
                  <p className="mt-5 text-[14px] leading-[1.7] text-foreground/80">{p.copy}</p>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-14 grid gap-y-3 font-serif text-[22px] text-ink/80 md:flex md:flex-wrap md:gap-x-10">
              {applications.map((a) => (
                <span key={a} className="flex items-center gap-3 before:size-1.5 before:shrink-0 before:bg-champagne before:content-[''] md:block md:before:hidden md:after:ml-10 md:after:text-champagne md:after:content-['/'] md:last:after:hidden">
                  {a}
                </span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* SAMPLE TO QUOTE */}
        <section className="section-pad">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div>
              <p className="eyebrow mb-4 text-sage">From sample to quote</p>
              <h2 className="display-h2 max-w-[14ch]">Three steps to your slab.</h2>
              <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.75] text-foreground/85">Nominal slab size 63 × 126 in. Samples and slab-yard visits are available in Atlanta.</p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {[
                { t: "Choose a design", c: "Compare four palettes and pick a few favorites.", href: "/collection", cta: "Browse the collection" },
                { t: "See the finish in person", c: "Request samples or visit our Atlanta slab yard.", href: "/contact?topic=samples", cta: "Request samples" },
                { t: "Get a project quote", c: "Share your dimensions and ask for fabrication, delivery and installation pricing.", href: "/cart", cta: "Build a quote" },
              ].map((s, i) => (
                <li key={s.t} className="grid grid-cols-[56px_1fr] gap-4 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-center">
                  <span className="font-serif text-[32px] leading-none text-champagne">{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-[28px] leading-none">{s.t}</h3>
                    <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-foreground/80">{s.c}</p>
                  </div>
                  <Link href={s.href} className="text-link col-start-2 text-ink sm:col-start-3">{s.cta}</Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PRICING */}
        <section className="section-pad bg-ivory">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-4 text-sage">Pricing</p>
                <h2 className="display-h2 max-w-[18ch]">Six price groups. One clear list.</h2>
              </div>
              <Link href="/pricing" className={buttonVariants({ size: "lg" })}>
                Full price list <ArrowRight />
              </Link>
            </div>
            <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-6">
              {priceGroups.map((g) => (
                <li key={g.group} className="bg-off-white p-6">
                  <p className="eyebrow text-sage">Group {g.group}</p>
                  <p className="mt-3 min-h-[2.4em] font-serif text-[22px] leading-tight">{g.name}</p>
                  <p className="mt-5 font-serif text-[34px] leading-none tabular-nums">{money(g.msrp)}</p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-sage">per slab, MSRP</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* TRADE */}
        <section id="trade" className="section-pad bg-forest text-off-white">
          <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
            <Reveal>
              <p className="eyebrow mb-5 text-champagne">04 / Designers · Architects · Builders · Fabricators</p>
              <h2 className="display-h2 !text-off-white">Your local Florim surface partner.</h2>
              <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.75] text-off-white/80">
                Atelier Surfaces supports the trade with material curation, sampling, project
                pricing and coordination. Bring us your drawings, elevations or inspiration and we
                will help shape a precise specification.
              </p>
              <Link href="/trade" className={cn(buttonVariants({ variant: "light", size: "lg" }), "mt-10")}>
                Explore the trade program <ArrowRight />
              </Link>
            </Reveal>
            <ol className="divide-y divide-off-white/20 border-y border-off-white/20">
              {trade.map((t, i) => (
                <Reveal as="li" key={t.n} delay={i * 100} className="grid grid-cols-[64px_1fr] gap-4 py-8">
                  <span className="font-serif text-[34px] leading-none text-champagne">{t.n}</span>
                  <div>
                    <h3 className="font-serif text-[30px] leading-none !text-off-white">{t.t}</h3>
                    <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-off-white/75">{t.c}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section-pad bg-off-white">
          <Reveal className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="eyebrow mb-5 text-sage">05 / Visit the slab yard</p>
              <h2 className="display-h2">Put Florim Stone in your next project.</h2>
            </div>
            <div className="space-y-8">
              <p className="max-w-[50ch] text-[17px] leading-[1.75] text-foreground/85">
                Request samples and the current price list, or visit us to select slabs in person.
              </p>
              <address className="border-l border-champagne pl-6 text-[16px] not-italic leading-[1.8] text-ink">
                Atelier Surfaces
                <br />
                {contact.address}
                <br />
                <a href={contact.phoneHref} className="underline-offset-4 hover:underline">{contact.phone}</a>
                <br />
                <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">{contact.email}</a>
              </address>
              <div className="flex flex-wrap gap-4">
                <a href={`mailto:${contact.email}?subject=Florim%20sample%20request`} className={buttonVariants({ size: "lg" })}>
                  Request samples
                </a>
                <a href={contact.phoneHref} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Call {contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </>
    </>
  );
}
