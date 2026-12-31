import type { Metadata } from "next";

import CartView from "@/components/cart/CartView";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Your Quote Basket",
  description: "Review the Florim Stone slabs you selected and send Atelier Surfaces a quote request.",
};

export default function CartPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Quote Basket" }]}
        eyebrow="Slabs · Quote request"
        title={<>Your <em className="text-forest">quote basket.</em></>}
        lead="Build a slab list and send it to us for a quote, samples or trade pricing."
      />
      <section className="section-pad">
        <CartView />
      </section>
    </>
  );
}
