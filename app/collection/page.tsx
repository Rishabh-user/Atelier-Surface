import type { Metadata } from "next";
import { Suspense } from "react";

import CollectionBrowser from "@/components/site/CollectionBrowser";
import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { designs, productCodeCount } from "@/content/designs";

export const metadata: Metadata = {
  title: "Large-Format Porcelain Panels Atlanta",
  description:
    "28 designs in 34 product codes: Florim Stone 12 mm porcelain slabs, 63″ × 126″, in marble, stone and solid-color looks. Glossy, Matte, Silk and Leather finishes.",
};

export default function CollectionPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Collection" }]}
        eyebrow="The material library"
        title={
          <>
            Find your <em className="text-forest">expression.</em>
          </>
        }
        lead={`${designs.length} designs in ${productCodeCount} product codes. Marble-inspired movement, tactile stone effects and quiet solid colors, all in 160 × 320 cm, 12 mm porcelain.`}
        image={{ src: "/hero/white-gold-marble.jpg", alt: "White porcelain countertop with warm gold veining and an integrated basin" }}
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px]">
          <Suspense fallback={<div className="h-96" />}>
            <CollectionBrowser />
          </Suspense>
          <p className="mt-14 text-[12px] text-sage">
            Slab photography courtesy of Florim. Request physical samples for true color and finish. Availability changes:
            contact us for current stock.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
