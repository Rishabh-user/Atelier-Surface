/**
 * One row per design and finish; built from the products in the database (see
 * getPriceItems in lib/cms/data.ts). No prices here or anywhere in public code: they are held in the portal database and shown only
 * to signed-in accounts.
 */
export type PriceItem = {
  /** Florim article number */
  article: string;
  slug: string;
  name: string;
  look: "Marble" | "Stone" | "Color";
  finish: "Glossy" | "Matte" | "Silk" | "Leather";
};

export const slabFacts = { size: '63" × 126" × 12 mm', sqft: 55.12 };

/** Finish names as printed on the official price sheets. */
export const finishLabel: Record<PriceItem["finish"], string> = {
  Glossy: "Glossy Mirror",
  Matte: "Matte",
  Silk: "Matte Silk",
  Leather: "Matte Leather",
};
