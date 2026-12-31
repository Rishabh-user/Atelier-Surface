import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import VideoCard from "@/components/site/VideoCard";
import PrintButton from "@/components/site/PrintButton";
import { getBanner, getPage, getProducts } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPage("resources");
  return { title: seo.title, description: seo.description };
}

export default async function ResourcesPage() {
  const t = await getPage("resources");
  // These figures describe the Florim Stone range.
  const florim = (await getProducts()).filter((p) => p.brandSlug === "florim");
  const codes = florim.reduce((n, p) => n + p.codes.length, 0);
  const count = (text: string) => text.replaceAll("{designs}", String(florim.length)).replaceAll("{codes}", String(codes));

  return (
    <>
      <PageHero
        panels={await getBanner("/resources")}
        crumbs={[{ label: t.hero.crumb }]}
        eyebrow={t.hero.eyebrow}
        title={<Rich text={t.hero.title} />}
        lead={t.hero.lead}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4 text-sage">{t.specSheet.eyebrow}</p>
              <h2 className="display-h2 max-w-[18ch]">{t.specSheet.title}</h2>
            </div>
            <PrintButton label={t.specSheet.printLabel} />
          </div>
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.specSheet.items.map((g, i) => (
              <li key={i} className="bg-off-white p-8">
                <p className="font-serif text-[clamp(40px,4.6vw,64px)] leading-none text-forest">{count(g.value)}</p>
                <p className="eyebrow mt-4 text-ink">{g.label}</p>
                <p className="mt-2 text-[14px] leading-[1.7] text-sage">{count(g.copy)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[70ch] text-[12px] leading-[1.7] text-sage">{t.specSheet.note}</p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.downloads.eyebrow}</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">{t.downloads.title}</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.downloads.items.map((d, i) => (
              <li key={i}>
                <a href={d.href} download className="group flex h-full flex-col border border-line bg-off-white p-8 transition-colors hover:border-forest">
                  <span className="eyebrow self-start border border-forest px-2 py-1 text-forest">{d.tag}</span>
                  <h3 className="mt-8 font-serif text-[32px] leading-[1.05]">{d.title}</h3>
                  <p className="mt-4 text-[14px] leading-[1.75] text-sage">{count(d.copy)}</p>
                  <span className="text-link mt-auto inline-flex items-center gap-2 pt-8 text-ink">
                    <Download className="size-4" /> {t.downloads.buttonLabel} · {d.meta}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-sage">
            {t.downloads.prompt}{" "}
            <Link href={t.downloads.link.href} className="text-link text-ink">{t.downloads.link.label}</Link>
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.videos.eyebrow}</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">{t.videos.title}</h2>
          <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {t.videos.items.map((v, i) => (
              <li key={i}>
                <VideoCard title={v.title} caption={v.caption} youtube={v.youtube} mp4={v.mp4} poster={v.image} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[12px] text-sage">{t.videos.note}</p>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-4 text-sage">{t.library.eyebrow}</p>
          <h2 className="display-h2 mb-12 max-w-[18ch]">{t.library.title}</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.library.items.map((s, i) => (
              <li key={i}>
                <Link href={s.href} className="group flex h-full flex-col border border-line bg-off-white p-8 transition-colors hover:border-forest">
                  <span className="eyebrow self-start border border-forest px-2 py-1 text-forest">{s.tag}</span>
                  <h3 className="mt-8 font-serif text-[32px] leading-[1.05]">{s.title}</h3>
                  <p className="mt-4 text-[14px] leading-[1.75] text-sage">{count(s.copy)}</p>
                  <span className="text-link mt-auto inline-flex items-center gap-2 pt-8 text-ink">
                    {s.cta} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 border-t border-line pt-10">
            <p className="eyebrow mb-4 text-sage">{t.florim.eyebrow}</p>
            <p className="mb-5 max-w-[70ch] text-[14px] leading-[1.7] text-sage">{t.florim.copy}</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[15px]">
              {t.florim.links.map((l, i) => (
                <li key={i}><a className="text-link text-ink" href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={t.cta.title} copy={t.cta.copy} />
    </>
  );
}
