"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import SlabVisual from "@/components/site/SlabVisual";
import { Badge } from "@/components/ui/badge";
import Rich from "@/components/site/Rich";
import { useSite } from "@/components/site/SiteData";
import type { Finish, Look } from "@/content/designs";
import { cn } from "@/lib/utils";

const finishes: ("All" | Finish)[] = ["All", "Glossy", "Matte", "Silk", "Leather"];
const looks: ("All" | Look)[] = ["All", "Marble", "Stone", "Color"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors",
        active
          ? "border-forest bg-forest text-off-white"
          : "border-line text-ink/70 hover:border-ink hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

export default function MaterialLibrary({
  text,
}: {
  text: { eyebrow: string; title: string; intro: string; note: string; link: string; featured: string[] };
}) {
  const { products } = useSite();
  const surfaces = text.featured.flatMap((slug) => products.find((p) => p.slug === slug) ?? []).map((d) => ({ ...d, sku: d.codes[0]?.sku, finish: d.codes[0]?.finish }));
  const [finish, setFinish] = React.useState<"All" | Finish>("All");
  const [look, setLook] = React.useState<"All" | Look>("All");

  const shown = surfaces.filter(
    (s) => (finish === "All" || s.finish === finish) && (look === "All" || s.look === look),
  );

  return (
    <section id="collection" className="section-pad bg-off-white">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow mb-5 text-sage">{text.eyebrow}</p>
            <h2 className="display-h2 max-w-[18ch]">
              <Rich text={text.title} />
            </h2>
          </div>
          <p className="max-w-[46ch] text-[16px] leading-[1.75] text-foreground/85">{text.intro}</p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4 border-y border-line py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by finish">
            <span className="eyebrow mr-2 text-sage">Finish</span>
            {finishes.map((f) => (
              <Chip key={f} active={finish === f} onClick={() => setFinish(f)}>{f}</Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by look">
            <span className="eyebrow mr-2 text-sage">Look</span>
            {looks.map((l) => (
              <Chip key={l} active={look === l} onClick={() => setLook(l)}>{l}</Chip>
            ))}
          </div>
        </div>

        <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-sage" aria-live="polite">
          {shown.length} {shown.length === 1 ? "surface" : "surfaces"}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {shown.map((s) => (
            <li key={s.slug}>
              <Link href={s.href} className="group block">
                <div className="relative aspect-[5/7] overflow-hidden bg-sand">
                  <div className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]">
                    <SlabVisual id={s.slug} image={s.image} palette={s.palette} look={s.look} alt={`${s.name} porcelain slab`} />
                  </div>
                  <Badge className="absolute left-3 top-3 rounded-none bg-off-white/90 text-[10px] uppercase tracking-[0.14em] text-ink">
                    {s.finish}
                  </Badge>
                  <span className="absolute right-3 top-3 flex size-8 items-center justify-center bg-off-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[26px] leading-none">{s.name}</h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-sage">{s.look}</span>
                </div>
                <p className="mt-2 text-[12px] tracking-[0.04em] text-sage">
                  {s.finish} · 12 mm · SKU {s.sku}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Link href="/collection" className="text-link text-ink">
            {text.link} <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <p className="mt-8 text-[12px] text-sage">{text.note}</p>
      </div>
    </section>
  );
}
