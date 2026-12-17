"use client";

import * as React from "react";

import { cartActions, useCartLines, type CartLine } from "@/components/cart/cart-store";
import { groupOf, itemByArticle, slabFacts, type PriceItem } from "@/content/pricing";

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

export type DetailedLine = CartLine & { item: PriceItem; unit: number; total: number; sqft: number };

export function useCart() {
  const lines = useCartLines();
  const { setOpen } = useCartDrawer();
  const detailed: DetailedLine[] = React.useMemo(
    () =>
      lines.flatMap((l) => {
        const item = itemByArticle(l.article);
        if (!item) return [];
        const unit = groupOf(item.group).msrp;
        return [{ ...l, item, unit, total: unit * l.qty, sqft: slabFacts.sqft * l.qty }];
      }),
    [lines],
  );
  const count = detailed.reduce((n, l) => n + l.qty, 0);
  const subtotal = detailed.reduce((n, l) => n + l.total, 0);
  const sqft = detailed.reduce((n, l) => n + l.sqft, 0);
  return {
    lines: detailed,
    count,
    subtotal,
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
