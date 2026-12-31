"use client";

import * as React from "react";

import type { DesignSet, Product } from "@/lib/cms/data";
import type { Settings } from "@/content/settings";

export type SiteData = {
  contact: Settings["contact"] & { phoneHref: string };
  header: Settings["header"];
  /** Without the long stories, which only the product page needs. */
  products: Omit<Product, "story">[];
  sets: DesignSet[];
};

const Context = React.createContext<SiteData | null>(null);

export function SiteDataProvider({ value, children }: { value: SiteData; children: React.ReactNode }) {
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSite() {
  const value = React.useContext(Context);
  if (!value) throw new Error("useSite needs SiteDataProvider");
  return value;
}
