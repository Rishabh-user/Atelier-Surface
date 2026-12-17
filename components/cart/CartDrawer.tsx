"use client";

import * as React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";

import { useCart, useCartDrawer } from "@/components/cart/CartProvider";
import SlabVisual from "@/components/site/SlabVisual";
import { buttonVariants } from "@/components/ui/button";
import { getDesign } from "@/content/designs";
import { finishLabel, money } from "@/content/pricing";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const { count } = useCart();
  const { setOpen } = useCartDrawer();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Open cart, ${count} ${count === 1 ? "slab" : "slabs"}`}
      className={cn("relative inline-flex size-11 items-center justify-center border border-line text-ink transition-colors hover:bg-ivory", className)}
    >
      <ShoppingBag className="size-5" />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center bg-forest px-1 text-[10px] font-medium leading-5 text-off-white">
          {count}
        </span>
      )}
    </button>
  );
}

export function CartLineThumb({ slug, name }: { slug: string; name: string }) {
  const d = getDesign(slug);
  if (!d) return <div className="size-full bg-sand" />;
  return <SlabVisual id={`cart-${slug}`} image={d.image} palette={d.palette} look={d.look} alt={`${name} slab`} sizes="96px" />;
}

export default function CartDrawer() {
  const { open, setOpen } = useCartDrawer();
  const { lines, count, subtotal, setQty, remove } = useCart();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  return (
    <div className={cn("fixed inset-0 z-[80]", open ? "visible" : "invisible pointer-events-none")} aria-hidden={!open}>
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close cart"
        onClick={() => setOpen(false)}
        className={cn("absolute inset-0 bg-ink/50 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your slab cart"
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-off-white text-ink shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="eyebrow text-sage">Your cart</p>
            <h2 className="mt-1 font-serif text-[28px] leading-none">
              {count} {count === 1 ? "slab" : "slabs"}
            </h2>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close cart" className="inline-flex size-10 items-center justify-center border border-line">
            <X className="size-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <ShoppingBag className="size-10 text-sage" />
            <p className="font-serif text-2xl">Your cart is empty</p>
            <p className="max-w-[30ch] text-[14px] leading-[1.7] text-sage">Add slabs from the collection or the price list to build a quote.</p>
            <Link href="/collection" onClick={() => setOpen(false)} className={buttonVariants({ size: "lg" })}>
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.article} className="flex gap-4 py-5">
                  <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-sand">
                    <CartLineThumb slug={l.item.slug} name={l.item.name} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-serif text-[22px] leading-tight">{l.item.name}</p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-sage">
                          {finishLabel[l.item.finish]} · #{l.item.article}
                        </p>
                      </div>
                      <button type="button" onClick={() => remove(l.article)} aria-label={`Remove ${l.item.name}`} className="text-sage hover:text-ink">
                        <X className="size-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-line">
                        <button type="button" aria-label="Decrease quantity" onClick={() => setQty(l.article, l.qty - 1)} className="inline-flex size-8 items-center justify-center hover:bg-ivory">
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] tabular-nums">{l.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQty(l.article, l.qty + 1)} className="inline-flex size-8 items-center justify-center hover:bg-ivory">
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <p className="text-[14px] tabular-nums">{money(l.total)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] uppercase tracking-[0.16em] text-sage">Estimated at MSRP</span>
                <span className="font-serif text-[30px] leading-none tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-2 text-[12px] leading-[1.6] text-sage">Suggested retail, slab material only. Tax, delivery, fabrication and installation are quoted by project.</p>
              <Link href="/cart" onClick={() => setOpen(false)} className={cn(buttonVariants({ size: "lg" }), "mt-5 w-full")}>
                Review cart &amp; request quote
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
