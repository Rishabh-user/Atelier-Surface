"use client";

import * as React from "react";

export type CartLine = { article: string; qty: number };

const KEY = "atelier-surfaces-cart-v1";
const EMPTY: CartLine[] = [];
let cache: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    cache = Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.article === "string" && l.qty > 0) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: CartLine[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const cartActions = {
  add(article: string, qty = 1) {
    const cur = read();
    const found = cur.find((l) => l.article === article);
    write(found ? cur.map((l) => (l.article === article ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...cur, { article, qty }]);
  },
  setQty(article: string, qty: number) {
    if (qty <= 0) return write(read().filter((l) => l.article !== article));
    write(read().map((l) => (l.article === article ? { ...l, qty: Math.min(99, qty) } : l)));
  },
  remove(article: string) {
    write(read().filter((l) => l.article !== article));
  },
  clear() {
    write([]);
  },
};

export function useCartLines(): CartLine[] {
  return React.useSyncExternalStore(subscribe, read, () => EMPTY);
}
