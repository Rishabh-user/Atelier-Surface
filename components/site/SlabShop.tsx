"use client";

import * as React from "react";

import SlabCard from "@/components/site/SlabCard";
import type { Product } from "@/lib/cms/data";
import { cn } from "@/lib/utils";

/** Product cards with look and finish filters. The filters stay on the page, so they create no extra addresses. */
export default function SlabShop({ products }: { products: Omit<Product, "story">[] }) {
  const [look, setLook] = React.useState("All");
  const [finish, setFinish] = React.useState("All");
  const looks = [...new Set(products.map((p) => p.look))];
  const finishes = [...new Set(products.flatMap((p) => p.codes.map((c) => c.finish)))];
  const shown = products.filter((p) => (look === "All" || p.look === look) && (finish === "All" || p.codes.some((c) => c.finish === finish)));
  const groups = [["Look", looks, look, setLook], ["Finish", finishes, finish, setFinish]] as const;

  return (
    <>
      <div className="mb-10 space-y-3 border-y border-line py-5">
        {groups.map(([name, options, value, set]) => (
          <div key={name} role="group" aria-label={`Filter by ${name.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2 w-14 text-sage">{name}</span>
            {["All", ...options].map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={value === o}
                onClick={() => set(o)}
                className={cn("border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors", value === o ? "border-forest bg-forest text-off-white" : "border-line text-ink/70 hover:border-ink hover:text-ink")}
              >
                {o}
              </button>
            ))}
          </div>
        ))}
        <p className="text-[11px] uppercase tracking-[0.2em] text-sage" aria-live="polite">{shown.length} designs</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {shown.map((p) => (
          <li key={p.slug}>
            <SlabCard d={p} />
            <p className="mt-1 text-[12px] text-sage">{[p.size, p.thicknesses.join(", ")].filter(Boolean).join(" · ")}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
