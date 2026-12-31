import type { Metadata } from "next";
import { ArrowRight, Flame, Droplets, ShieldCheck, Weight } from "lucide-react";

import HeroSlider from "@/components/site/HeroSlider";
import Image from "next/image";
import Link from "next/link";
import MaterialLibrary from "@/components/site/MaterialLibrary";
import Reveal from "@/components/site/Reveal";
import Rich from "@/components/site/Rich";
import SlabVisual from "@/components/site/SlabVisual";
import { buttonVariants } from "@/components/ui/button";
import { getPage, getProducts, getSettings } from "@/lib/cms/data";
import { telHref } from "@/lib/cms/phone";
import { cn } from "@/lib/utils";

const icons = [Flame, Droplets, ShieldCheck, Weight];
/** The middle photo of the three sits a little lower. */
const offsets = ["", "sm:translate-y-8", ""];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPage("home");
  return { title: { absolute: t.seo.title }, description: t.seo.description };
}

export default async function Home() {
  const [t, products, { contact }] = await Promise.all([getPage("home"), getProducts(), getSettings()]);
  const bySlug = (slug: string) => products.find((p) => p.slug === slug) ?? products[0];
  const story = bySlug(t.story.slug);
  const phoneHref = telHref(contact.phone);

  return (
    <>
      <>
        <HeroSlider {...t.slider} />

        {/* STATEMENT */}
        <section className="section-pad bg-ivory">
          <Reveal className="mx-auto max-w-[1100px] text-center">
            <p className="eyebrow mb-8 text-sage">{t.statement.eyebrow}</p>
            <p className="font-serif text-[clamp(30px,4vw,56px)] leading-[1.15] text-ink">
              <Rich text={t.statement.title} />
            </p>
            <p className="mx-auto mt-8 max-w-[62ch] text-[17px] leading-[1.75] text-foreground/85">{t.statement.copy}</p>
          </Reveal>

          <Reveal className="mx-auto mt-14 grid max-w-[1440px] gap-4 sm:grid-cols-3 lg:mt-20 lg:gap-6">
            {t.statement.photos.map((p, i) => (
              <div key={`${p.src}-${i}`} className={`group relative aspect-[4/5] overflow-hidden bg-sand ${offsets[i % offsets.length]}`}>
                {p.src && <Image src={p.src} alt={p.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />}
              </div>
            ))}
          </Reveal>
        </section>

        {/* AUDIENCES */}
        <section className="section-pad">
          <div className="mx-auto max-w-[1440px]">
            <p className="eyebrow mb-5 text-sage">{t.audiences.eyebrow}</p>
            <h2 className="display-h2 mb-12 max-w-[22ch]"><Rich text={t.audiences.title} /></h2>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {t.audiences.items.map((a) => (
                <li key={a.title}>
                  <Link href={a.href} className="group flex h-full flex-col bg-off-white p-8 transition-colors hover:bg-ivory">
                    <h3 className="font-serif text-[28px] leading-tight">{a.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-foreground/80">{a.copy}</p>
                    <ArrowRight className="mt-6 size-4 text-forest transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <MaterialLibrary text={t.library} />

        {/* DESIGN ORIGINS */}
        <section id="origins" className="section-pad bg-forest-deep text-off-white">
          <div className="mx-auto max-w-[1440px]">
            <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="eyebrow mb-5 text-champagne">{t.origins.eyebrow}</p>
                <h2 className="display-h2 max-w-[16ch] !text-off-white">
                  <Rich text={t.origins.title} em="text-champagne" />
                </h2>
              </div>
              <p className="max-w-[46ch] text-[16px] leading-[1.75] text-off-white/75">{t.origins.intro}</p>
            </Reveal>

            <ul className="mt-14 grid gap-px bg-off-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {t.origins.items.map((o, i) => {
                const s = bySlug(o.swatch);
                return (
                  <Reveal as="li" key={o.part} delay={i * 80} className="bg-forest-deep md:max-lg:last:col-span-2">
                    <div className="group h-full">
                      <div className="aspect-[16/10] overflow-hidden md:aspect-[4/3] md:max-lg:[li:last-child_&]:aspect-[8/3] lg:aspect-[4/5]">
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
              <SlabVisual id="story-gold" image={story.image} palette={story.palette} look={story.look} alt={`${story.name} porcelain slab`} sizes="(min-width:1024px) 45vw, 100vw" />
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow mb-5 text-sage">{t.story.eyebrow}</p>
              <h2 className="display-h2"><Rich text={t.story.title} /></h2>
              <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.8] text-foreground/85">{t.story.copy}</p>
              <dl className="mt-10 grid max-w-[460px] grid-cols-2 gap-6 border-t border-line pt-6 text-[13px]">
                {t.story.facts.map((f) => (
                  <div key={f.label}><dt className="eyebrow text-sage">{f.label}</dt><dd className="mt-1">{f.value}</dd></div>
                ))}
              </dl>
              <Link href={t.story.link.href} className="text-link mt-10">{t.story.link.label} <ArrowRight className="size-4" /></Link>
            </Reveal>
          </div>
        </section>

        {/* PERFORMANCE */}
        <section id="performance" className="section-pad bg-ivory">
          <div className="mx-auto max-w-[1440px]">
            <Reveal className="max-w-[780px]">
              <p className="eyebrow mb-5 text-sage">{t.performance.eyebrow}</p>
              <h2 className="display-h2">
                <Rich text={t.performance.title} />
              </h2>
              <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.75] text-foreground/85">{t.performance.intro}</p>
            </Reveal>

            <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {t.performance.items.map((p, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <Reveal as="li" key={p.label} delay={i * 80} className="bg-ivory p-8 lg:p-10">
                    <Icon className="size-6 text-forest" strokeWidth={1.25} aria-hidden="true" />
                    <p className="mt-8 font-serif text-[clamp(40px,4vw,58px)] leading-none text-ink">{p.stat}</p>
                    <p className="eyebrow mt-3 text-sage">{p.label}</p>
                    <p className="mt-5 text-[14px] leading-[1.7] text-foreground/80">{p.copy}</p>
                  </Reveal>
                );
              })}
            </ul>

          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="section-pad bg-off-white">
          <div className="mx-auto max-w-[1440px]">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-5 text-sage">{t.applications.eyebrow}</p>
                <h2 className="display-h2 max-w-[18ch]"><Rich text={t.applications.title} /></h2>
              </div>
              <Link href={t.applications.button.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
                {t.applications.button.label} <ArrowRight />
              </Link>
            </Reveal>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {t.applications.items.map((a, i) => (
                <Reveal as="li" key={a.title} delay={(i % 3) * 80}>
                  <Link href={a.href} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                      {a.image && <Image src={a.image} alt={a.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]" />}
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/55 to-transparent" />
                    </div>
                    <h3 className="mt-5 font-serif text-[26px] leading-tight">{a.title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-foreground/75">{a.copy}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* SAMPLE TO QUOTE */}
        <section className="section-pad">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div>
              <p className="eyebrow mb-4 text-sage">{t.steps.eyebrow}</p>
              <h2 className="display-h2 max-w-[14ch]"><Rich text={t.steps.title} /></h2>
              <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.75] text-foreground/85">{t.steps.intro}</p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {t.steps.items.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[56px_1fr] gap-4 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-center">
                  <span className="font-serif text-[32px] leading-none text-champagne">{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-[28px] leading-none">{s.title}</h3>
                    <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-foreground/80">{s.copy}</p>
                  </div>
                  <Link href={s.href} className="text-link col-start-2 text-ink sm:col-start-3">{s.cta}</Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTES AND TRADE PRICING */}
        <section className="section-pad bg-ivory">
          <div className="mx-auto max-w-[1440px]">
            <p className="eyebrow mb-4 text-sage">{t.pricing.eyebrow}</p>
            <h2 className="display-h2 max-w-[20ch]"><Rich text={t.pricing.title} /></h2>
            <ul className="mt-12 grid gap-px bg-line md:grid-cols-2">
              {t.pricing.items.map((x) => (
                <li key={x.title} className="flex flex-col items-start gap-6 bg-off-white p-8 lg:p-10">
                  <h3 className="font-serif text-[34px] leading-none">{x.title}</h3>
                  <p className="max-w-[46ch] text-[16px] leading-[1.75] text-foreground/85">{x.copy}</p>
                  <Link href={x.href} className={cn(buttonVariants({ size: "lg" }), "mt-auto")}>
                    {x.title} <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* TRADE */}
        <section id="trade" className="section-pad bg-forest text-off-white">
          <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
            <Reveal>
              <p className="eyebrow mb-5 text-champagne">{t.trade.eyebrow}</p>
              <h2 className="display-h2 !text-off-white"><Rich text={t.trade.title} em="text-champagne" /></h2>
              <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.75] text-off-white/80">{t.trade.copy}</p>
              <Link href={t.trade.button.href} className={cn(buttonVariants({ variant: "light", size: "lg" }), "mt-10")}>
                {t.trade.button.label} <ArrowRight />
              </Link>
              <div className="group relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block">
                {t.trade.photo.src && <Image src={t.trade.photo.src} alt={t.trade.photo.alt} fill sizes="40vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />}
              </div>
            </Reveal>
            <ol className="divide-y divide-off-white/20 border-y border-off-white/20">
              {t.trade.steps.map((s, i) => (
                <Reveal as="li" key={s.number} delay={i * 100} className="grid grid-cols-[64px_1fr] gap-4 py-8">
                  <span className="font-serif text-[34px] leading-none text-champagne">{s.number}</span>
                  <div>
                    <h3 className="font-serif text-[30px] leading-none !text-off-white">{s.title}</h3>
                    <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-off-white/75">{s.copy}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section-pad bg-off-white">
          <div className="group relative mx-auto mb-14 aspect-[16/9] max-w-[1440px] overflow-hidden sm:aspect-[21/8] lg:mb-20">
            {t.visit.photo.src && <Image src={t.visit.photo.src} alt={t.visit.photo.alt} fill sizes="100vw" className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]" />}
          </div>
          <Reveal className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="eyebrow mb-5 text-sage">{t.visit.eyebrow}</p>
              <h2 className="display-h2"><Rich text={t.visit.title} /></h2>
            </div>
            <div className="space-y-8">
              <p className="max-w-[50ch] text-[17px] leading-[1.75] text-foreground/85">{t.visit.copy}</p>
              <address className="border-l border-champagne pl-6 text-[16px] not-italic leading-[1.8] text-ink">
                Atelier Surfaces
                <br />
                {contact.address}
                <br />
                <a href={phoneHref} className="underline-offset-4 hover:underline">{contact.phone}</a>
                <br />
                <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">{contact.email}</a>
              </address>
              <div className="flex flex-wrap gap-4">
                <a href={`mailto:${contact.email}?subject=${encodeURIComponent(t.visit.emailSubject)}`} className={buttonVariants({ size: "lg" })}>
                  {t.visit.emailButton}
                </a>
                <a href={phoneHref} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  {t.visit.callButton} {contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </>
    </>
  );
}
