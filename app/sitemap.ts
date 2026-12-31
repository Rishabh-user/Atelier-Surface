import type { MetadataRoute } from "next";

import { applicationPages } from "@/content/applications";
import { articles } from "@/content/articles";
import { brands } from "@/content/brands";
import { designSets } from "@/content/sets";
import { designs } from "@/content/designs";
import { siteUrl } from "@/content/site";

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
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...designs.map((d) => `/collection/${d.slug}`),
    ...designSets.map((s) => `/collections/${s.id}`),
    ...brands.map((b) => `/brands/${b.slug}`),
    ...applicationPages.map((a) => `/applications/${a.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
