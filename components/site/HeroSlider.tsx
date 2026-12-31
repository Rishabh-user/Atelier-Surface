"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Button = { label: string; href: string };
type Slide = { id: string; label: string; image: string; alt: string; position: string; kicker: string; title: string[]; copy: string; caption: string };

const INTERVAL = 7000;

export default function HeroSlider({
  slides,
  primaryButton,
  secondaryButton,
  specLine,
}: {
  slides: Slide[];
  primaryButton: Button;
  secondaryButton: Button;
  specLine: string;
}) {
  const count = slides.length;
  const [index, setI] = React.useState(0);
  const i = index < count ? index : 0;
  const [prev, setPrev] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(true);
  const [hover, setHover] = React.useState(false);

  const go = React.useCallback((n: number) => {
    if (!count) return;
    setI((cur) => {
      const next = (n + count) % count;
      if (next !== cur) setPrev(cur);
      return next;
    });
  }, [count]);

  const running = playing && !hover;

  // Load the other slides only after the page has, so they don't slow the first.
  const [rest, setRest] = React.useState(false);
  React.useEffect(() => {
    let t = 0;
    const later = () => {
      t = window.setTimeout(() => setRest(true), 1500);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.removeEventListener("load", later);
      window.clearTimeout(t);
    };
  }, []);

  React.useEffect(() => {
    if (!running || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(i + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [i, running, go, count]);

  const s = slides[i];
  const next = slides[(i + 1) % count];
  if (!s) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured surfaces"
      className="bg-ivory"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="grid min-h-[calc(100svh-136px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* IMAGE: wipes in from the right */}
        <div className="relative order-1 h-[56svh] min-h-[340px] overflow-hidden bg-sand lg:order-2 lg:h-auto">
          {slides.map((sl, n) => (
            <div
              key={`${sl.id}-${n}`}
              aria-hidden={n !== i}
              className={cn(
                "absolute inset-0",
                n === i ? cn("z-20", prev !== null && "hero-wipe") : n === prev ? "z-10" : "z-0 [clip-path:inset(0_0_0_100%)]",
              )}
            >
              {sl.image && (n === 0 || rest || n === i) && (
                <Image
                  src={sl.image}
                  alt={sl.alt}
                  fill
                  preload={n === 0}
                  fetchPriority={n === 0 ? "high" : "auto"}
                  loading={n === 0 ? undefined : "eager"}
                  sizes="(min-width: 1024px) 85vw, 100vw"
                  className={cn("object-cover", n === i && "hero-zoom")}
                  style={{ objectPosition: sl.position }}
                />
              )}
            </div>
          ))}

          {/* caption chip */}
          <div className="absolute bottom-0 left-0 z-30 hidden bg-ivory px-6 py-4 lg:block">
            <p className="eyebrow text-sage">
              {String(i + 1).padStart(2, "0")} · {s.caption}
            </p>
          </div>

          {/* next-slide preview */}
          <button
            type="button"
            onClick={() => go(i + 1)}
            aria-label={`Next slide: ${next.label}`}
            className="group absolute bottom-5 right-5 z-30 hidden w-[200px] overflow-hidden border border-off-white/70 bg-ink/40 text-left text-off-white backdrop-blur-sm md:block"
          >
            <span className="relative block aspect-[16/9] overflow-hidden">
              {rest && next.image && <Image src={next.image} alt="" fill loading="eager" sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />}
            </span>
            <span className="flex items-center justify-between px-3 py-2 text-[10px] uppercase tracking-[0.18em]">
              Next <ArrowRight className="size-3.5" />
            </span>
          </button>
        </div>

        {/* TEXT: solid panel, so copy is always legible */}
        <div className="order-2 flex flex-col justify-between px-[var(--gutter)] py-10 lg:order-1 lg:py-14 lg:pl-[max(var(--gutter),calc((100vw-1440px)/2))] lg:pr-14">
          <div key={s.id} className={prev === null ? undefined : "hero-rise"}>
            <p className="eyebrow mb-6 flex items-center gap-4 text-forest">
              <span className="h-px w-10 bg-forest" aria-hidden="true" />
              {s.kicker}
            </p>
            <h1 className="font-serif text-[clamp(46px,5.6vw,92px)] font-medium leading-[0.96] text-ink">
              {s.title.map((line, li) => (
                <span key={li} className={cn("block", li >= 2 && "italic text-forest")}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-[42ch] text-[17px] leading-[1.75] text-foreground">{s.copy}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href={primaryButton.href} className={buttonVariants({ size: "lg" })}>
                {primaryButton.label} <ArrowUpRight />
              </Link>
              <Link href={secondaryButton.href} className="text-link text-ink">
                {secondaryButton.label}
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <ul className="flex gap-2" aria-label="Choose slide">
              {slides.map((sl, n) => (
                <li key={`${sl.id}-${n}`} className="flex-1">
                  <button
                    type="button"
                    onClick={() => go(n)}
                    aria-label={`Show slide ${n + 1}: ${sl.label}`}
                    aria-current={n === i}
                    className="block w-full py-3 lg:py-2"
                  >
                    <span className="relative block h-[3px] w-full bg-ink/15">
                      <span
                        key={`${i}-${running}`}
                        className={cn(
                          "absolute inset-y-0 left-0 bg-forest",
                          n < i && "w-full",
                          n > i && "w-0",
                          n === i && (running ? "hero-progress" : "w-full"),
                        )}
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="whitespace-nowrap font-serif text-[22px] text-ink">
                {String(i + 1).padStart(2, "0")}
                <span className="text-sage"> / {String(count).padStart(2, "0")}</span>
              </p>
              <p className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-sage 2xl:block">
                {specLine}
              </p>
              <div className="flex gap-2">
                <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((v) => !v)} className="flex size-10 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-off-white">
                  {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
                <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)} className="flex size-10 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-off-white">
                  <ArrowLeft className="size-4" />
                </button>
                <button type="button" aria-label="Next slide" onClick={() => go(i + 1)} className="flex size-10 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-off-white">
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
