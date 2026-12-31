import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import Rich from "@/components/site/Rich";
import { getBanner, getCustomPages } from "@/lib/cms/data";

/** Pages created in the admin under "New pages". */
type Params = { params: Promise<{ slug: string }> };

const find = async (params: Params["params"]) => {
  const { slug } = await params;
  return (await getCustomPages()).find((p) => p.id === slug);
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = await find(params);
  return page ? { title: page.seo.title || page.title.replaceAll("*", ""), description: page.seo.description || page.lead } : {};
}

async function CustomContent({ params }: Params) {
  const page = await find(params);
  if (!page) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: page.title.replaceAll("*", "") }]} eyebrow={page.eyebrow} title={<Rich text={page.title} />} lead={page.lead} panels={await getBanner(`/${page.id}`)} />
      <article className="section-pad">
        <div className="mx-auto max-w-[760px] space-y-10">
          {page.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2 className="font-serif text-[32px] leading-tight">{s.heading}</h2>}
              {s.body.split(/\n\s*\n/).map((text, k) => (
                <p key={k} className="mt-4 whitespace-pre-line text-[17px] leading-[1.8] text-foreground/85">{text}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <CtaBand />
    </>
  );
}

export default function CustomPageRoute({ params }: Params) {
  return (
    <Suspense>
      <CustomContent params={params} />
    </Suspense>
  );
}
