"use client";

import * as React from "react";
import { Check, ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AddToCart({ article, size = "default", className, label = "Add to quote" }: { article: string; size?: "default" | "sm" | "lg"; className?: string; label?: string }) {
  const { add, lines } = useCart();
  const inCart = lines.find((l) => l.article === article)?.qty ?? 0;
  const [flash, setFlash] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(article, 1);
        setFlash(true);
        window.setTimeout(() => setFlash(false), 1600);
      }}
      className={cn(buttonVariants({ size, variant: inCart ? "outline" : "default" }), className)}
    >
      {flash ? <Check /> : <ShoppingBag />}
      {flash ? "Added" : inCart ? `${label} (${inCart})` : label}
    </button>
  );
}
