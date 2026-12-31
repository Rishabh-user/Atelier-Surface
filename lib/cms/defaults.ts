/**
 * The content the site started with. It seeds the database, and is what shows
 * for anything the database does not hold yet. Edit content in /admin, not here.
 */
import { applicationPages } from "@/content/applications";
import { articles, published } from "@/content/articles";
import { banners } from "@/content/banners";
import { brands } from "@/content/brands";
import { designs, parts } from "@/content/designs";
import { landing } from "@/content/landing";
import { pageDefaults } from "@/content/pages";
import { designSets } from "@/content/sets";
import { settingsDefaults } from "@/content/settings";

export type Doc = { id: string } & Record<string, unknown>;

export const defaults = {
  products: designs.map((d) => ({ id: d.slug, brandSlug: "florim", ...d })),
  brands: brands.map((b) => ({ id: b.slug, ...b })),
  sets: designSets.map((s) => ({ ...s, slugs: [...s.slugs] as string[] })),
  parts: parts.map((p) => ({ ...p, id: String(p.part) })),
  applications: applicationPages.map((a) => ({ id: a.slug, ...a })),
  articles: articles.map((a) => ({ id: a.slug, date: published, ...a })),
  banners: Object.entries(banners).map(([id, set]) => ({ id, panels: set.map(([src, alt, position]) => ({ src, alt, position: position ?? "" })) })),
  pages: [...pageDefaults, ...Object.entries(landing).map(([key, page]) => ({ id: key, ...page }))] as Doc[],
  settings: settingsDefaults as Doc[],
  /** Pages created in the admin. */
  custom: [] as Doc[],
};

export type Collection = keyof typeof defaults;
export const isCollection = (c: string): c is Collection => Object.hasOwn(defaults, c);
