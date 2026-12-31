"use client";

import * as React from "react";

import { cartActions, useCartLines, type CartLine } from "@/components/cart/cart-store";
import { useSite } from "@/components/site/SiteData";
import { slabFacts, type PriceItem } from "@/content/pricing";

type Ctx = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

const DrawerCtx = React.createContext<Ctx>({ open: false, setOpen: () => {} });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const value = React.useMemo(() => ({ open, setOpen }), [open]);
  return <DrawerCtx.Provider value={value}>{children}</DrawerCtx.Provider>;
}

export const useCartDrawer = () => React.useContext(DrawerCtx);

export type DetailedLine = CartLine & { item: PriceItem; sqft: number };

export function useCart() {
  const lines = useCartLines();
  const { setOpen } = useCartDrawer();
  const { products } = useSite();
  const items = React.useMemo(
    () => new Map(products.flatMap((d) => d.codes.map((c) => [c.sku, { article: c.sku, slug: d.slug, name: d.name, look: d.look, finish: c.finish }] as const))),
    [products],
  );
  const detailed: DetailedLine[] = React.useMemo(
    () =>
      lines.flatMap((l) => {
        const item = items.get(l.article);
        if (!item) return [];
        return [{ ...l, item, sqft: slabFacts.sqft * l.qty }];
      }),
    [lines, items],
  );
  const count = detailed.reduce((n, l) => n + l.qty, 0);
  const sqft = detailed.reduce((n, l) => n + l.sqft, 0);
  return {
    lines: detailed,
    count,
    sqft,
    add: (article: string, qty = 1, openDrawer = true) => {
      cartActions.add(article, qty);
      if (openDrawer) setOpen(true);
    },
    setQty: cartActions.setQty,
    remove: cartActions.remove,
    clear: cartActions.clear,
  };
}
