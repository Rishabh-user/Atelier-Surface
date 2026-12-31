import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import Logo from "@/components/site/Logo";
import { designSets } from "@/content/sets";
import { getDesign } from "@/content/designs";
import { contact } from "@/content/surfaces";

// Mix looks so neighbouring slabs contrast: interleave the four palette sets.
const stripDesigns = (() => {
  const lists = designSets.map((set) => set.slugs.map((slug) => getDesign(slug)!).filter((d) => d?.image));
  const out: NonNullable<ReturnType<typeof getDesign>>[] = [];
  for (let i = 0; i < 7; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
})();

const columns = [
  {
    title: "Collection",
    links: [
      ...designSets.map((s) => [s.title, `/collection?set=${s.id}`] as const),
      ["Design origins", "/design-origins"],
      ["Performance", "/performance"],
      ["Applications", "/applications"],
    ],
  },
  {
    title: "Buy & specify",
    links: [
      ["Quote basket", "/quote-basket"],
      ["Trade pricing", "/contact?topic=trade"],
      ["For fabricators", "/trade/fabricators"],
      ["For designers", "/trade/designers-architects"],
      ["For showrooms", "/trade/showrooms"],
      ["Request samples", "/contact?topic=samples"],
      ["Project quote", "/contact?topic=quote"],
      ["Trade program", "/trade"],
      ["Trade account", "/trade/apply"],
      ["Resources & downloads", "/resources"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Brands", "/brands"],
      ["Inspiration", "/inspiration"],
      ["Blog", "/blog"],
      ["FAQ", "/faq"],
      ["Contact", "/contact"],
      ["Visit us", "/visit"],
      ["Privacy policy", "/privacy"],
      ["Terms of use", "/terms"],
    ],
  },
] as const;

const facts = ["12 mm porcelain", "63 × 126 in", "28 designs", "Made in Italy"];

export default function SiteFooter() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
  return (
    <footer className="bg-ink text-off-white/80">
      {/* slab strip: full-bleed, auto-sliding, pauses on hover */}
      <div className="slab-marquee-wrap overflow-hidden border-b border-off-white/10 py-3" role="region" aria-label="Florim Stone designs">
        <ul className="slab-marquee flex w-max">
          {[0, 1].flatMap((copy) =>
            stripDesigns.map((d) => (
              <li key={`${copy}-${d.slug}`} className="pr-2" aria-hidden={copy === 1 ? true : undefined}>
                <Link
                  href={d.href}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="group relative block h-44 w-32 overflow-hidden bg-ink sm:h-52 sm:w-40 lg:h-60 lg:w-44"
                >
                  <Image
                    src={d.image!}
                    alt={copy === 1 ? "" : `${d.name} porcelain slab`}
                    fill
                    sizes="180px"
                    className="object-cover brightness-[.72] saturate-[.9] transition duration-700 ease-out group-hover:scale-110 group-hover:brightness-100 group-hover:saturate-100"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="block font-serif text-[20px] leading-[1.05] text-off-white">{d.name}</span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-champagne">{d.look} · View</span>
                  </span>
                  <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </li>
            )),
          )}
        </ul>
      </div>

      <div className="px-[var(--edge)] pt-16 lg:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1.25fr_2fr] lg:gap-20">
          {/* brand + contact */}
          <div>
            <Logo tone="light" className="h-16" />
            <p className="mt-6 max-w-[38ch] text-[15px] leading-[1.75] text-off-white/70">
              Florim Stone porcelain slabs for kitchens, baths, fireplaces, interior walls and more. Made in Italy, supplied from Atlanta.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {facts.map((f) => (
                <li key={f} className="border border-off-white/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-off-white/75">{f}</li>
              ))}
            </ul>

            <address className="mt-10 space-y-4 text-[15px] not-italic">
              <a href={mapHref} target="_blank" rel="noreferrer" className="group flex items-start gap-3 hover:text-off-white">
                <MapPin className="mt-1 size-4 shrink-0 text-champagne" aria-hidden="true" />
                <span>
                  Atelier Surfaces
                  <br />
                  {contact.address}
                  <span className="mt-1.5 flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-champagne">
                    Get directions <ArrowUpRight className="size-3.5" />
                  </span>
                </span>
              </a>
              <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-off-white">
                <Phone className="size-4 shrink-0 text-champagne" aria-hidden="true" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all hover:text-off-white">
                <Mail className="size-4 shrink-0 text-champagne" aria-hidden="true" />
                {contact.email}
              </a>
            </address>
          </div>

          {/* link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-10">
            {columns.map((c) => (
              <div key={c.title} className={c.title === "Company" ? "col-span-2 sm:col-span-1" : undefined}>
                <h3 className="eyebrow mb-6 border-b border-off-white/15 pb-4 font-sans text-champagne">{c.title}</h3>
                <ul className="space-y-3.5 text-[14px]">
                  {c.links.map(([l, h]) => (
                    <li key={l}>
                      <Link href={h} className="inline-block text-off-white/75 transition-all hover:translate-x-1 hover:text-off-white">{l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-4 border-t border-off-white/15 py-7 text-[11px] uppercase tracking-[0.18em] text-off-white/50 md:flex-row md:items-center md:justify-between">
          <span>© Atelier Surfaces · Premium architectural surfaces · Georgia</span>
          <span className="normal-case tracking-normal text-off-white/40">Photography courtesy of Florim.</span>
          <a href="#top" className="inline-flex items-center gap-2 text-off-white/70 hover:text-off-white">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
