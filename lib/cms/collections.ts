/** How each kind of content appears in the admin. */
import type { Collection } from "@/lib/cms/defaults";

export type CollectionInfo = {
  label: string;
  one: string;
  help: string;
  /** The field shown as each entry's name in lists. */
  name: (doc: Record<string, unknown>) => string;
  /** Whether entries can be added and removed, or are fixed slots. */
  editable: boolean;
  /** The field that must match the entry's web address. */
  key?: "slug" | "id" | "part";
  path?: (id: string) => string;
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const title = (id: string) => id.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export const collections: Record<Collection, CollectionInfo> = {
  products: { label: "Products", one: "product", help: "Slab designs: photos, finishes, article numbers and stories.", name: (d) => str(d.name), editable: true, key: "slug", path: (id) => `/collection/${id}` },
  sets: { label: "Palette collections", one: "collection", help: "The browse sets, and which designs are in each.", name: (d) => str(d.title), editable: true, key: "id", path: (id) => `/collections/${id}` },
  parts: { label: "Design origins groups", one: "group", help: "The five origin groups products belong to.", name: (d) => str(d.title), editable: true, key: "part" },
  brands: { label: "Brands", one: "brand", help: "Manufacturers. Only add a brand once its agreement is signed.", name: (d) => str(d.name), editable: true, key: "slug", path: (id) => `/brands/${id}` },
  applications: { label: "Applications", one: "application", help: "Kitchen, bathroom, fireplace and other application pages.", name: (d) => str(d.name), editable: true, key: "slug", path: (id) => `/applications/${id}` },
  articles: { label: "Blog", one: "article", help: "Guides and articles. Start a paragraph with - for a bullet, or | between cells for a table row.", name: (d) => str(d.title), editable: true, key: "slug", path: (id) => `/blog/${id}` },
  pages: { label: "Pages", one: "page", help: "The wording, buttons and search titles of each fixed page.", name: (d) => title(str(d.crumb) || str(d.id)), editable: false },
  custom: { label: "New pages", one: "page", help: "Pages you create yourself. Each gets its own address.", name: (d) => str(d.title).replaceAll("*", ""), editable: true, key: "id", path: (id) => `/${id}` },
  banners: { label: "Banners", one: "banner", help: "The photos across the top of each inner page, listed by page address.", name: (d) => str(d.id), editable: true, key: "id" },
  settings: { label: "Site settings", one: "setting", help: "Contact details, menus, footer and the closing call to action.", name: (d) => title(str(d.id)), editable: false },
};

/** Addresses the site already uses, which a new page cannot take. */
export const reserved = ["about", "admin", "api", "applications", "blog", "brands", "cart", "collection", "collections", "contact", "design-origins", "downloads", "faq", "inspiration", "lander", "media", "performance", "portal", "pricing", "privacy", "quote-basket", "resources", "terms", "trade", "visit", "hero", "img", "slabs", "brand", "icon", "sitemap.xml", "robots.txt"];
