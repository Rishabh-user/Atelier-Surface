import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Inspiration & Projects",
  description: "Kitchens, baths, living spaces, hospitality and outdoor settings in large-format porcelain, photographed by FLORIM.",
};

// FLORIM marketing photography. Add Atelier's own projects (with client
// permission) here as they are completed.
const shots = [
  { src: "/img/home-kitchen-worktop.jpg", t: "Kitchen countertop", href: "/applications/kitchen-countertops" },
  { src: "/img/home-living-room.jpg", t: "Living space", href: "/applications/fireplace-cladding" },
  { src: "/img/home-marble-table.jpg", t: "Marble-look table", href: "/applications/furniture-bars" },
  { src: "/img/home-rooftop-pool.jpg", t: "Rooftop terrace", href: "/applications/facades" },
  { src: "/img/bath-vanity.jpg", t: "Bathroom vanity", href: "/applications/bathrooms-showers" },
  { src: "/img/home-lounge.jpg", t: "Hospitality lounge", href: "/applications/furniture-bars" },
  { src: "/img/home-kitchen-backsplash.jpg", t: "Backsplash and countertop", href: "/applications/kitchen-countertops" },
  { src: "/img/home-dining-table.jpg", t: "Dining room", href: "/applications/furniture-bars" },
  { src: "/img/home-basin.jpg", t: "Integrated basin", href: "/applications/bathrooms-showers" },
];

export default function InspirationPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Inspiration" }]} eyebrow="Inspiration & projects" title={<>Spaces to <em className="text-forest">borrow from.</em></>} lead="Settings from FLORIM's photography, each linked to the application behind it." />
      <section className="section-pad">
        <ul className="mx-auto grid max-w-[1440px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((s) => (
            <li key={s.src}>
              <Link href={s.href} className="group relative block aspect-[4/3] overflow-hidden bg-sand">
                <Image src={s.src} alt={`${s.t}, porcelain surfaces`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 pt-16 font-serif text-[24px] text-off-white">{s.t}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-[1440px] text-[12px] text-sage">Photography courtesy of FLORIM.</p>
      </section>
      <CtaBand title="Have a project to share?" copy="Send us photos of finished work in FLORIM stone. With permission, we will feature it here." />
    </>
  );
}
