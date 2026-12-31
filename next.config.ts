import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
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
