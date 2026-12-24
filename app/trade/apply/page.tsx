import type { Metadata } from "next";

import PageHero from "@/components/site/PageHero";
import TradeAccountForm from "@/components/site/TradeAccountForm";

export const metadata: Metadata = {
  title: "Trade Account Application",
  description: "Apply for an Atelier Surfaces trade account: fabricators, architects, designers, showrooms, builders and remodelers in Georgia.",
};

export default function TradeApplyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Trade", href: "/trade" }, { label: "Apply" }]} eyebrow="Trade professionals" title="Open a trade account" lead="Tell us about your business. We review each application and follow up with next steps." />
      <section className="section-pad">
        <div className="mx-auto max-w-[860px]">
          <TradeAccountForm />
        </div>
      </section>
    </>
  );
}
