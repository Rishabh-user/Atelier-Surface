import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Image uploads in the admin (4 MB limit, plus form overhead).
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  images: { formats: ["image/avif", "image/webp"] },
  // Until launch, also send noindex as a header so PDFs and images are covered
  // (see content/site.ts).
  async headers() {
    if (process.env.ALLOW_INDEXING === "true") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // Public prices were removed, and "Cart" became "Quote Basket": keep old links working.
  // "/lander" is the parked page that ateliersurfaces.com showed before this site.
  async redirects() {
    return [
      ["/cart", "/quote-basket"],
      ["/pricing", "/trade"],
      ["/downloads/Atelier_Surfaces_Homeowner_Slab_Price_Guide_Dec2026.pdf", "/trade"],
      ["/downloads/Atelier_Surfaces_Florim_Stone_Retail_Collection_2027.pdf", "/trade"],
      ["/lander", "/"],
      ["/brands/florim", "/florim-slabs"],
      // Articles replaced on December 31, 2026.
      ["/blog/porcelain-vs-quartz-countertops", "/blog/crystalline-silica-countertops"],
      ...["benefits-of-large-format-porcelain", "porcelain-kitchen-countertops", "porcelain-shower-walls-bathrooms", "porcelain-fireplace-cladding", "porcelain-outdoor-kitchens", "porcelain-care-and-durability", "surface-design-trends-2027"].map((slug) => [`/blog/${slug}`, "/blog"]),
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
