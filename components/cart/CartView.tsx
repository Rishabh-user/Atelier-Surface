"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Send, ShoppingBag, Trash2 } from "lucide-react";

import { CartLineThumb } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";
import { Button, buttonVariants } from "@/components/ui/button";
import { finishLabel, money, slabFacts } from "@/content/pricing";
import { contact } from "@/content/surfaces";
import { cn } from "@/lib/utils";

const field =
  "w-full border border-line bg-off-white px-4 py-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-sage/70 focus:border-forest";

export default function CartView() {
  const { lines, count, subtotal, setQty, remove, clear } = useCart();
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const out: string[] = [
      "QUOTE REQUEST: Florim Stone slabs",
      "",
      `Name: ${get("name")}`,
      get("company") ? `Company: ${get("company")}` : "",
      `Role: ${get("role")}`,
      `Email: ${get("email")}`,
      get("phone") ? `Phone: ${get("phone")}` : "",
      get("project") ? `Project / location: ${get("project")}` : "",
      "",
      `SLABS (${slabFacts.size} each)`,
      ...lines.map((l) => `- ${l.qty} x ${l.item.name}, ${finishLabel[l.item.finish]} (article ${l.item.article}), MSRP ${money(l.unit)}/slab = ${money(l.total)}`),
      "",
      `Total: ${count} slabs`,
      `Estimated at suggested retail (MSRP): ${money(subtotal)}`,
      "",
      get("message"),
    ].filter((x, i, a) => x !== "" || a[i - 1] !== "");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Quote request: ${count} Florim Stone slabs`)}&body=${encodeURIComponent(out.join("\n"))}`;
    setSent(true);
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-[560px] flex-col items-center gap-6 py-16 text-center">
        <ShoppingBag className="size-12 text-sage" />
        <h2 className="font-serif text-[40px] leading-none">Your cart is empty</h2>
        <p className="text-[16px] leading-[1.75] text-sage">
          Choose slabs from the collection or the price list, then send us the cart as a quote request.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/collection" className={buttonVariants({ size: "lg" })}>Browse the collection</Link>
          <Link href="/pricing" className={buttonVariants({ size: "lg", variant: "outline" })}>View price list</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <div>
        <div className="flex items-end justify-between border-b border-line pb-4">
          <h2 className="font-serif text-[34px] leading-none">
            {count} {count === 1 ? "slab" : "slabs"}
          </h2>
          <button type="button" onClick={clear} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sage hover:text-ink">
            <Trash2 className="size-3.5" /> Clear cart
          </button>
        </div>
        <ul className="divide-y divide-line">
          {lines.map((l) => (
            <li key={l.article} className="flex gap-5 py-6">
              <Link href={`/collection/${l.item.slug}`} className="relative h-36 w-24 shrink-0 overflow-hidden bg-sand">
                <CartLineThumb slug={l.item.slug} name={l.item.name} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={`/collection/${l.item.slug}`} className="font-serif text-[28px] leading-tight hover:text-forest">{l.item.name}</Link>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-sage">
                      {finishLabel[l.item.finish]} · {l.item.look} · Article {l.item.article}
                    </p>
                    <p className="mt-1 text-[12px] text-sage">{money(l.unit)} per slab · {slabFacts.size}</p>
                  </div>
                  <p className="font-serif text-[26px] tabular-nums">{money(l.total)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="inline-flex items-center border border-line">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty(l.article, l.qty - 1)} className="inline-flex size-10 items-center justify-center hover:bg-ivory">
                      <Minus className="size-4" />
                    </button>
                    <span className="w-10 text-center text-[14px] tabular-nums">{l.qty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setQty(l.article, l.qty + 1)} className="inline-flex size-10 items-center justify-center hover:bg-ivory">
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <button type="button" onClick={() => remove(l.article)} className="text-[11px] uppercase tracking-[0.16em] text-sage hover:text-ink">Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t border-line pt-6 text-[13px] leading-[1.7] text-sage">
          Prices are suggested retail (MSRP) per slab and cover the slab material only. Availability, tax, delivery, fabrication and installation are quoted by project.
        </div>
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="border border-line bg-ivory p-7">
          <p className="eyebrow text-sage">Order summary</p>
          <dl className="mt-5 space-y-3 text-[15px]">
            <div className="flex justify-between"><dt>Slabs</dt><dd className="tabular-nums">{count}</dd></div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="text-[12px] uppercase tracking-[0.16em] text-sage">Estimated at MSRP</dt>
              <dd className="font-serif text-[36px] leading-none tabular-nums">{money(subtotal)}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <h3 className="font-serif text-[28px]">Request a quote</h3>
          <input name="name" required placeholder="Full name" autoComplete="name" className={field} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="email" type="email" required placeholder="Email" autoComplete="email" className={field} />
            <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" className={field} />
          </div>
          <input name="company" placeholder="Company / fabrication shop" autoComplete="organization" className={field} />
          <select name="role" defaultValue="Fabricator" className={field}>
            {["Fabricator", "Designer / architect", "Builder / remodeler", "Homeowner", "Other"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <input name="project" placeholder="Project name and location" className={field} />
          <textarea name="message" rows={3} placeholder="Anything else: timing, delivery, slab selection visit" className={cn(field, "resize-y")} />
          <Button type="submit" size="lg" className="w-full">
            Send quote request <Send />
          </Button>
          <p className="text-[12px] leading-[1.6] text-sage">
            There is no online payment. Submitting opens your email app with this cart filled in, addressed to {contact.email}. We reply with confirmed pricing, availability and next steps.
          </p>
          {sent && (
            <p role="status" className="border border-forest bg-forest/5 p-4 text-[14px] text-forest">
              Your email app should have opened. If it did not, email {contact.email} or call {contact.phone}.
            </p>
          )}
        </form>
        <Link href="/collection" className="text-link mt-6 inline-flex items-center gap-2 text-ink">
          Continue browsing <ArrowRight className="size-4" />
        </Link>
      </aside>
    </div>
  );
}
