import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import SlabVisual from "@/components/site/SlabVisual";
import { Badge } from "@/components/ui/badge";
import type { Design } from "@/content/designs";

export default function SlabCard({ d }: { d: Omit<Design, "story"> }) {
  return (
    <Link href={d.href} className="group block">
      <div className="relative aspect-[5/7] overflow-hidden bg-sand">
        <div className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]">
          <SlabVisual id={d.slug} image={d.image} palette={d.palette} look={d.look} alt={`${d.name} porcelain slab`} />
        </div>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {d.codes.map((c) => (
            <Badge key={c.sku} className="rounded-none bg-off-white/90 text-[10px] uppercase tracking-[0.14em] text-ink">
              {c.finish}
            </Badge>
          ))}
        </div>
        <span className="absolute right-3 top-3 flex size-8 items-center justify-center bg-off-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-[26px] leading-none">{d.name}</h3>
        <span className="text-[10px] uppercase tracking-[0.16em] text-sage">{d.look}</span>
      </div>
      <p className="mt-2 text-[12px] tracking-[0.04em] text-sage">{d.stone}</p>
    </Link>
  );
}
