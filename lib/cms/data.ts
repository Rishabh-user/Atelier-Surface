/**
 * Everything the public pages show. Cached, and refreshed the moment something
 * is saved in /admin (tag "content").
 */
import { cacheLife, cacheTag } from "next/cache";

import type { ApplicationPage } from "@/content/applications";
import type { Article } from "@/content/articles";
import type { Brand } from "@/content/brands";
import type { Design } from "@/content/designs";
import type { Landing } from "@/content/landing";
import type { PageContent, PageId } from "@/content/pages";
import type { PriceItem } from "@/content/pricing";
import type { Settings } from "@/content/settings";
import type { Collection, Doc } from "@/lib/cms/defaults";
import { readCollection } from "@/lib/cms/store";

export type Product = Design & { brandSlug: string; brand: string; material: string; thicknesses: string[]; size: string };
export type DesignSet = { id: string; title: string; line: string; slugs: string[] };
export type Part = { id: string; part: number; title: string; line: string };
export type Panel = { src: string; alt: string; position?: string; caption?: string; href?: string };
export type CustomPage = { id: string; title: string; eyebrow: string; lead: string; sections: { heading: string; body: string }[]; seo: { title: string; description: string } };

async function docs(collection: Collection): Promise<Doc[]> {
  "use cache";
  cacheTag("content");
  cacheLife("hours");
  return readCollection(collection);
}

const list = async <T>(collection: Collection) => (await docs(collection)) as unknown as T[];

export async function getProducts(): Promise<Product[]> {
  const [items, brands] = await Promise.all([list<Design & { brandSlug: string }>("products"), getBrands()]);
  return items.map((d) => {
    const b = brands.find((x) => x.slug === d.brandSlug) ?? brands[0];
    return { ...d, href: `/collection/${d.slug}`, image: d.image || undefined, brand: b?.name ?? "", material: b?.material ?? "", thicknesses: b?.thicknesses ?? [], size: b?.size ?? "" };
  });
}

export const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);

/** One row per design and finish: what the portal stocks, prices and sells. */
export async function getPriceItems(): Promise<PriceItem[]> {
  return (await getProducts()).flatMap((d) => d.codes.map((c) => ({ article: c.sku, slug: d.slug, name: d.name, look: d.look, finish: c.finish })));
}

export const getBrands = () => list<Brand>("brands");
export const getBrand = async (slug: string) => (await getBrands()).find((b) => b.slug === slug);
export const getSets = () => list<DesignSet>("sets");
export const getParts = () => list<Part>("parts");
export const getApplications = () => list<ApplicationPage>("applications");
export const getApplication = async (slug: string) => (await getApplications()).find((a) => a.slug === slug);
export const getArticles = () => list<Article & { date: string }>("articles");
export const getArticle = async (slug: string) => (await getArticles()).find((a) => a.slug === slug);
export const getCustomPages = () => list<CustomPage>("custom");

export async function getPage<K extends PageId>(id: K): Promise<PageContent<K>> {
  return (await docs("pages")).find((d) => d.id === id) as unknown as PageContent<K>;
}

export async function getLanding(id: string): Promise<Landing> {
  return (await docs("pages")).find((d) => d.id === id) as unknown as Landing;
}

export async function getSettings(): Promise<Settings> {
  const all = await docs("settings");
  return Object.fromEntries(all.map((d) => [d.id, d])) as unknown as Settings;
}

/** The photos in an inner page's banner. */
export async function getBanner(key: string): Promise<Panel[]> {
  const sets = await list<{ id: string; panels: Panel[] }>("banners");
  return (sets.find((s) => s.id === key) ?? sets.find((s) => s.id === "Brands") ?? sets[0])?.panels.filter((p) => p.src) ?? [];
}

/** Four named slabs: the given designs first, filled up from the rest of the catalog. */
export async function slabPanels(slugs: string[], currentSlug?: string): Promise<Panel[]> {
  const products = await getProducts();
  const start = Math.max(0, products.findIndex((d) => d.slug === slugs[0]));
  const rest = [...products.slice(start), ...products.slice(0, start)].map((d) => d.slug);
  return [...new Set([...slugs, ...rest])]
    .map((slug) => products.find((d) => d.slug === slug))
    .filter((d) => d?.image)
    .slice(0, 4)
    .map((d) => ({ src: d!.image!, alt: `${d!.name} porcelain slab`, caption: d!.name, href: d!.slug === currentSlug ? undefined : d!.href }));
}
