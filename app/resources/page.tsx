import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import VideoCard from "@/components/site/VideoCard";
import PrintButton from "@/components/site/PrintButton";
import { productCodeCount } from "@/content/designs";

export const metadata: Metadata = {
  title: "Technical Resources & Downloads",
  description:
    "Spec sheet, price guide, design origins and fabrication tips for Florim Stone 12 mm porcelain slabs, ready to read or print.",
};

const glance = [
  { v: '63" × 126"', l: "Full slab", c: "160 × 320 cm. Covers most islands without a seam." },
  { v: "12 mm", l: "Thickness", c: 'About ½". Build up the edge with a miter for a thicker look.' },
  { v: "55 sq ft", l: "Usable surface", c: "5.12 m² per slab." },
  { v: "6.1 lb", l: "Per sq ft", c: "About one-third the weight of 3 cm granite or quartz." },
  { v: "28", l: "Designs", c: `${productCodeCount} product codes in marble, stone and solid-color looks.` },
  { v: "4", l: "Finishes", c: "Glossy Mirror, Matte, Matte Silk and Matte Leather." },
];

const sheets = [
  { tag: "Price guide", t: "Price groups & article list", c: "Six price groups with suggested retail per slab and every article number.", href: "/pricing", cta: "Open price guide" },
  { tag: "Brochure", t: "Design origins", c: "Twenty-eight designs grouped by the natural stone that inspired them, from Italian marbles to Brazilian quartzites.", href: "/design-origins", cta: "Read the brochure" },
  { tag: "Flyer", t: "Performance at a glance", c: "Heat, stain and scratch resistance, strength figures and how Florim compares with quartz and granite.", href: "/performance", cta: "See the numbers" },
  { tag: "Guide", t: "Fabrication & applications", c: "Where to use 12 mm slabs, with fabricator tips for cutting, edges and installation.", href: "/applications", cta: "Open the guide" },
  { tag: "Slab story", t: "Eternal Gold", c: "The story behind one of the collection's most celebrated white-and-gold marbles.", href: "/collection/eternal-gold-a", cta: "Read the story" },
  { tag: "Trade", t: "Trade program", c: "How designers, architects, builders and fabricators work with Atelier Surfaces.", href: "/trade", cta: "See how it works" },
];

const videos = [
  { title: "FLORIM stone slabs", caption: "Florim's film on the FLORIM stone slab collection.", mp4: "https://www.florim.com/media/filer_public/d0/e6/d0e64bd7-0790-44d1-bdc1-eca3e56f20e4/florim_stone.mp4", poster: "/hero/kitchen-marble-wall.jpg" },
  { title: "FLORIM stone: new colors 2026", caption: "The newest FLORIM stone colors for 2026.", youtube: "_iGYJ9CRq3E", poster: "/video/new-colors-2026.jpg" },
  { title: "Florim 4.0 factory, Fiorano Modenese", caption: "Inside Florim's new fully digital production plant in Italy.", youtube: "biQ9qi9IjXE", poster: "/video/factory.jpg" },
  { title: "Florim @ KBIS 2026", caption: "Florim at the Kitchen & Bath Industry Show 2026.", youtube: "xc5jRYSOXiw", poster: "/video/kbis-2026.jpg" },
];

const downloads = [
  { file: "Atelier_Surfaces_Florim_Stone_Brochure.pdf", tag: "Introduction", t: "Florim Stone brochure", c: "A general introduction for fabricators, architects and designers: the four palettes, all 28 designs and how pricing works.", meta: "8 pages" },
  { file: "Atelier_Surfaces_Fabricator_Invitation.pdf", tag: "Fabricators", t: "Fabricator invitation", c: "Send us your project dimensions, preferred finish and slab count, and we will help confirm availability and material pricing.", meta: "1 page" },
  { file: "Atelier_Surfaces_Homeowner_Showroom_Flyer.pdf", tag: "Homeowners", t: "See the slab before you decide", c: "A one-page flyer for clients who want to request samples or see the slabs in person.", meta: "1 page" },
  { file: "Atelier_Surfaces_Project_Quote_Request.pdf", tag: "Fillable form", t: "Project quote request", c: "A fillable PDF to send us your project details. You can also request a quote online.", meta: "1 page, fillable" },
  { file: "Atelier_Surfaces_Homeowner_Slab_Price_Guide_Dec2026.pdf", tag: "Homeowners", t: "Slab price guide", c: "Suggested retail prices for all 28 designs, by finish and article number. Prices are per slab for material only; fabrication, delivery and installation are quoted by project.", meta: "2 pages, Dec 10 2026" },
  { file: "Atelier_Surfaces_Trade_Referral_Program_Dec2026.pdf", tag: "Designers · Architects · Builders · Remodelers", t: "Trade referral program", c: "$200 per qualifying slab, $400 on a qualifying two-slab project. How to register a referral and when it is paid.", meta: "1 page, Dec 10 2026" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Technical Resources" }]}
        eyebrow="Technical resources · Brochures · Spec sheets"
        title={
          <>
            Everything to <em className="text-forest">specify and sell.</em>
          </>
        }
        lead="Short, printable references for Florim Stone 12 mm slabs. Share them with clients, fabricators and project teams."
        image={{ src: "/img/kitchen-worktop.jpg", alt: "Stone-effect porcelain kitchen worktop", position: "center 55%" }}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4 text-sage">Spec sheet</p>
              <h2 className="display-h2 max-w-[18ch]">The slab at a glance.</h2>
            </div>
            <PrintButton label="Print spec sheet" />
          </div>
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {glance.map((g) => (
              <li key={g.l} className="bg-off-white p-8">
                <p className="font-serif text-[clamp(40px,4.6vw,64px)] leading-none text-forest">{g.v}</p>
                <p className="eyebrow mt-4 text-ink">{g.l}</p>
                <p className="mt-2 text-[14px] leading-[1.7] text-sage">{g.c}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[70ch] text-[12px] leading-[1.7] text-sage">
            Made in Italy by Florim. Mesh-backed slabs, 12 mm thick. Weight and coverage figures are nominal.
          </p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Downloads</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">Brochures, guides &amp; forms.</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {downloads.map((d) => (
              <li key={d.file}>
                <a href={`/downloads/${d.file}`} download className="group flex h-full flex-col border border-line bg-off-white p-8 transition-colors hover:border-forest">
                  <span className="eyebrow self-start border border-forest px-2 py-1 text-forest">{d.tag}</span>
                  <h3 className="mt-8 font-serif text-[32px] leading-[1.05]">{d.t}</h3>
                  <p className="mt-4 text-[14px] leading-[1.75] text-sage">{d.c}</p>
                  <span className="text-link mt-auto inline-flex items-center gap-2 pt-8 text-ink">
                    <Download className="size-4" /> Download PDF · {d.meta}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-sage">
            Prefer to fill it in online?{" "}
            <Link href="/contact?topic=quote" className="text-link text-ink">Request a project quote</Link>
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Videos</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">See the slabs and where they are made.</h2>
          <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {videos.map((v) => (
              <li key={v.title}>
                <VideoCard {...v} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[12px] text-sage">Videos by Florim. YouTube content loads only after you press play.</p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">Library</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">Brochures, flyers &amp; guides.</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sheets.map((s) => (
              <li key={s.t}>
                <Link href={s.href} className="group flex h-full flex-col border border-line bg-off-white p-8 transition-colors hover:border-forest">
                  <span className="eyebrow self-start border border-forest px-2 py-1 text-forest">{s.tag}</span>
                  <h3 className="mt-8 font-serif text-[32px] leading-[1.05]">{s.t}</h3>
                  <p className="mt-4 text-[14px] leading-[1.75] text-sage">{s.c}</p>
                  <span className="text-link mt-auto inline-flex items-center gap-2 pt-8 text-ink">
                    {s.cta} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 border-t border-line pt-10">
            <p className="eyebrow mb-4 text-sage">From Florim</p>
            <p className="mb-5 max-w-[70ch] text-[14px] leading-[1.7] text-sage">
              Florim publishes catalogs, technical data sheets, guides and manuals, certifications and training for trade professionals. Some tools need a free myFlorim professional account.
            </p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[15px]">
              <li><a className="text-link text-ink" href="https://www.florim.com/en/download" target="_blank" rel="noreferrer">Download center: catalogs, data sheets, manuals, certifications</a></li>
              <li><a className="text-link text-ink" href="https://www.florim.com/en/services-for-professionals/solutions-for/retailers" target="_blank" rel="noreferrer">Florim for professionals: retailers</a></li>
              <li><a className="text-link text-ink" href="https://www.florim.com/en/products/brand/florim-stone" target="_blank" rel="noreferrer">FLORIM stone colors &amp; collections</a></li>
              <li><a className="text-link text-ink" href="https://www.florim.com/it" target="_blank" rel="noreferrer">florim.com</a></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Need a printed brochure or sample set?" copy="Tell us what you need and we will have it ready for your next client meeting or slab-yard visit." />
    </>
  );
}
