"use client";

import * as React from "react";
import { Search } from "lucide-react";

import SlabCard from "@/components/site/SlabCard";
import { designs, finishes, parts, type Finish, type Look } from "@/content/designs";
import { cn } from "@/lib/utils";

const partLabels: Record<number, string> = { 1: "Italy · Marbles", 2: "Italy · Stone", 3: "Brazil", 4: "Spain · France · Turkey", 5: "Graphic & solids" };
const looks: ("All" | Look)[] = ["All", "Marble", "Stone", "Color"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors",
        active ? "border-forest bg-forest text-off-white" : "border-line text-ink/70 hover:border-ink hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

export default function CollectionBrowser({ initialPart }: { initialPart?: number }) {
  const [q, setQ] = React.useState("");
  const [finish, setFinish] = React.useState<"All" | Finish>("All");
  const [look, setLook] = React.useState<"All" | Look>("All");
  const [part, setPart] = React.useState<number>(initialPart ?? 0);

  const shown = designs.filter((d) => {
    const hay = `${d.name} ${d.stone} ${d.region} ${d.paletteText} ${d.codes.map((c) => c.sku).join(" ")}`.toLowerCase();
    return (
      (!q || hay.includes(q.toLowerCase())) &&
      (finish === "All" || d.codes.some((c) => c.finish === finish)) &&
      (look === "All" || d.look === look) &&
      (part === 0 || d.part === part)
    );
  });

  const reset = () => {
    setQ("");
    setFinish("All");
    setLook("All");
    setPart(0);
  };

  return (
    <div>
      <div className="space-y-5 border-y border-line py-6">
        <label className="flex items-center gap-3 border border-line bg-off-white px-4 py-3 focus-within:border-forest">
          <Search className="size-4 text-sage" aria-hidden="true" />
          <span className="sr-only">Search designs, stones, places or product codes</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by design, stone, place or product code"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-sage"
          />
        </label>
        <div className="grid gap-5 lg:grid-cols-3">
          <div role="group" aria-label="Filter by finish" className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2 w-14 text-sage">Finish</span>
            {(["All", ...finishes] as const).map((f) => (
              <Chip key={f} active={finish === f} onClick={() => setFinish(f)}>{f}</Chip>
            ))}
          </div>
          <div role="group" aria-label="Filter by look" className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2 w-14 text-sage">Look</span>
            {looks.map((l) => (
              <Chip key={l} active={look === l} onClick={() => setLook(l)}>{l}</Chip>
            ))}
          </div>
          <div role="group" aria-label="Filter by origin" className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2 w-14 text-sage">Origin</span>
            <Chip active={part === 0} onClick={() => setPart(0)}>All</Chip>
            {parts.map((p) => (
              <Chip key={p.part} active={part === p.part} onClick={() => setPart(p.part)}>
                {partLabels[p.part]}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-sage" aria-live="polite">
        {shown.length} {shown.length === 1 ? "design" : "designs"}
      </p>

      {shown.length ? (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {shown.map((d) => (
            <li key={d.slug}>
              <SlabCard d={d} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 border border-line p-12 text-center">
          <p className="font-serif text-3xl text-ink">No designs match.</p>
          <button type="button" onClick={reset} className="text-link mt-6 text-ink">Clear filters</button>
        </div>
      )}
    </div>
  );
}
