import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { buttonVariants } from "@/components/ui/button";
import Rich from "@/components/site/Rich";
import type { Landing } from "@/content/landing";
import { getBanner } from "@/lib/cms/data";

/** Shared layout for the customer landing pages. */
export default async function LandingPage({ page }: { page: Landing }) {
  const [primary, secondary] = page.actions;
  return (
    <>
      <PageHero
        crumbs={[...(page.parent ? [page.parent] : []), { label: page.crumb }]}
        eyebrow={page.eyebrow}
        title={<Rich text={page.title} />}
        panels={await getBanner(page.path)}
        lead={page.lead}
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={primary.href} className={buttonVariants({ size: "lg" })}>
            {primary.label} <ArrowRight />
          </Link>
          <Link href={secondary.href} className="text-link text-ink">{secondary.label}</Link>
        </div>
      </PageHero>
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="display-h2 mb-14 max-w-[20ch]">{page.heading}</h2>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {page.points.map((p) => (
              <li key={p.t} className="bg-off-white p-8">
                <h3 className="font-serif text-[28px] leading-none">{p.t}</h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-foreground/85">{p.c}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
