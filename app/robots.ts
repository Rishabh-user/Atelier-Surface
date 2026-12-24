import type { MetadataRoute } from "next";

import { allowIndexing, siteUrl } from "@/content/site";

// Crawling stays allowed even when indexing is off: a crawler has to fetch a
// page to see its noindex tag and drop it from results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(allowIndexing && { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
