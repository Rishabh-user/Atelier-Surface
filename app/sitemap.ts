import type { MetadataRoute } from "next";

import { siteUrl } from "@/content/site";
import { getApplications, getArticles, getBrands, getCustomPages, getProducts, getSets } from "@/lib/cms/data";

const pages = [
  "",
  "/collection",
  "/design-origins",
  "/performance",
  "/applications",
  "/trade",
  "/resources",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/visit",
  "/trade/fabricators",
  "/trade/designers-architects",
  "/trade/showrooms",
  "/brands",
  "/inspiration",
  "/blog",
  "/trade/apply",
  "/florim-slabs",
  "/porcelain-slabs",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, sets, brands, applications, articles, custom] = await Promise.all([getProducts(), getSets(), getBrands(), getApplications(), getArticles(), getCustomPages()]);
  return [
    ...pages,
    ...products.map((d) => `/collection/${d.slug}`),
    ...sets.map((s) => `/collections/${s.id}`),
    ...brands.filter((b) => b.slug !== "florim").map((b) => `/brands/${b.slug}`),
    ...applications.map((a) => `/applications/${a.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
    ...custom.map((p) => `/${p.id}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
