/** Every product, tagged with its brand and material. */
import { brands } from "@/content/brands";
import { designs, type Design } from "@/content/designs";

export type Product = Design & { brandSlug: string; brand: string; material: string; thicknesses: string[]; size: string };

const tag = (items: Design[], brandSlug: string): Product[] => {
  const b = brands.find((x) => x.slug === brandSlug)!;
  return items.map((d) => ({ ...d, brandSlug, brand: b.name, material: b.material, thicknesses: b.thicknesses, size: b.size }));
};

export const products: Product[] = [...tag(designs, "florim")];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const unique = (pick: (p: Product) => string | string[]) => [...new Set(products.flatMap(pick))];
