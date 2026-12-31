import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { getSettings } from "@/lib/cms/data";
import { telHref } from "@/lib/cms/phone";

export default async function CtaBand({ title, copy }: { title?: string; copy?: string }) {
  const { cta, contact } = await getSettings();
  return (
    <section className="bg-forest px-[var(--edge)] py-20 text-off-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow mb-5 text-champagne">{cta.eyebrow}</p>
          <h2 className="max-w-[18ch] font-serif text-[clamp(34px,4.4vw,64px)] leading-[1.04] !text-off-white">{title || cta.title}</h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.75] text-off-white/80">{copy || cta.copy}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link href={cta.button.href} className={buttonVariants({ variant: "light", size: "lg" })}>
            {cta.button.label} <ArrowRight />
          </Link>
          <a href={telHref(contact.phone)} className="text-link text-off-white">
            Call {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
