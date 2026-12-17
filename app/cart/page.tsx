import type { Metadata } from "next";

import CartView from "@/components/cart/CartView";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the Florim Stone slabs you selected and send Atelier Surfaces a quote request.",
};

export default function CartPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Cart" }]}
        eyebrow="Slabs · Quote request"
        title={<>Your <em className="text-forest">cart.</em></>}
        lead="Build a slab list, see the suggested retail total, and send it to us as a quote request."
      />
      <section className="section-pad">
        <CartView />
      </section>
    </>
  );
}
