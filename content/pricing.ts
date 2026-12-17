/**
 * Public price list: suggested retail (MSRP) per slab, by price group.
 * Source: Atelier Surfaces homeowner slab price guide and fabricator price list, Dec 10 2026.
 * Fabricator net cost, margins and SPIFF amounts are trade-confidential
 * and deliberately NOT included here.
 */
export type PriceGroup = {
  group: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  covers: string;
  /** suggested retail per slab, USD */
  msrp: number;
  /** suggested retail per sq ft, USD */
  msrpSqft: number;
};

export const priceGroups: PriceGroup[] = [
  { group: 1, name: "Color Matte", covers: "White, Black", msrp: 1709, msrpSqft: 31.01 },
  { group: 2, name: "Stone Matte", covers: "Stone Brown, Stone Gris, Marfil", msrp: 1758, msrpSqft: 31.89 },
  { group: 3, name: "Marble Matte", covers: "Bianco Lasa, Capraia, Yamuna", msrp: 1811, msrpSqft: 32.85 },
  { group: 4, name: "Stone Leather", covers: "Arena Conchiglia, Stone Lucania", msrp: 1859, msrpSqft: 33.73 },
  { group: 5, name: "Silk Marbles & Stones", covers: "Silk finishes, Marfil Glossy, Dusty Rose Leather", msrp: 1961, msrpSqft: 35.57 },
  { group: 6, name: "Glossy Marbles", covers: "13 glossy marbles, Solid Black Leather", msrp: 2062, msrpSqft: 37.41 },
];

export type PriceItem = {
  /** Florim article number */
  article: string;
  slug: string;
  name: string;
  look: "Marble" | "Stone" | "Color";
  finish: "Glossy" | "Matte" | "Silk" | "Leather";
  group: PriceGroup["group"];
};

export const priceItems: PriceItem[] = [
  { article: "751224", slug: "color-black", name: "Color Black", look: "Color", finish: "Matte", group: 1 },
  { article: "751212", slug: "color-white", name: "Color White", look: "Color", finish: "Matte", group: 1 },
  { article: "777613", slug: "marfil", name: "Marfil", look: "Stone", finish: "Matte", group: 2 },
  { article: "751236", slug: "stone-brown", name: "Stone Brown", look: "Stone", finish: "Matte", group: 2 },
  { article: "759760", slug: "stone-gris", name: "Stone Gris", look: "Stone", finish: "Matte", group: 2 },
  { article: "772948", slug: "bianco-lasa", name: "Bianco Lasa", look: "Marble", finish: "Matte", group: 3 },
  { article: "772942", slug: "marble-capraia", name: "Marble Capraia", look: "Marble", finish: "Matte", group: 3 },
  { article: "768755", slug: "yamuna", name: "Yamuna", look: "Marble", finish: "Matte", group: 3 },
  { article: "791734", slug: "arena-conchiglia", name: "Arena Conchiglia", look: "Stone", finish: "Leather", group: 4 },
  { article: "784098", slug: "stone-lucania", name: "Stone Lucania", look: "Stone", finish: "Leather", group: 4 },
  { article: "791725", slug: "bronze-fantasy", name: "Bronze Fantasy", look: "Marble", finish: "Silk", group: 5 },
  { article: "791728", slug: "dusty-rose", name: "Dusty Rose", look: "Marble", finish: "Leather", group: 5 },
  { article: "780446", slug: "marble-aubisque", name: "Marble Aubisque", look: "Marble", finish: "Silk", group: 5 },
  { article: "784197", slug: "marble-beryl", name: "Marble Beryl", look: "Marble", finish: "Silk", group: 5 },
  { article: "784106", slug: "marble-brun", name: "Marble Brun", look: "Marble", finish: "Silk", group: 5 },
  { article: "784104", slug: "marble-mahal", name: "Marble Mahal", look: "Marble", finish: "Silk", group: 5 },
  { article: "784102", slug: "marble-yamuna-moka", name: "Marble Yamuna Moka", look: "Marble", finish: "Silk", group: 5 },
  { article: "777615", slug: "marfil", name: "Marfil", look: "Stone", finish: "Glossy", group: 5 },
  { article: "780437", slug: "pearl-travertine", name: "Pearl Travertine", look: "Stone", finish: "Silk", group: 5 },
  { article: "791733", slug: "travertine-nut", name: "Travertine Nut", look: "Stone", finish: "Silk", group: 5 },
  { article: "791731", slug: "solid-black", name: "Solid Black", look: "Color", finish: "Leather", group: 6 },
  { article: "791690", slug: "apuano-oro", name: "Apuano Oro", look: "Marble", finish: "Glossy", group: 6 },
  { article: "772951", slug: "bianco-lasa", name: "Bianco Lasa", look: "Marble", finish: "Glossy", group: 6 },
  { article: "791727", slug: "dusty-rose", name: "Dusty Rose", look: "Marble", finish: "Glossy", group: 6 },
  { article: "768760", slug: "eternal-gold-a", name: "Eternal Gold A", look: "Marble", finish: "Glossy", group: 6 },
  { article: "768761", slug: "eternal-gold-b", name: "Eternal Gold B", look: "Marble", finish: "Glossy", group: 6 },
  { article: "768749", slug: "marble-breach-a", name: "Marble Breach A", look: "Marble", finish: "Glossy", group: 6 },
  { article: "772945", slug: "marble-capraia", name: "Marble Capraia", look: "Marble", finish: "Glossy", group: 6 },
  { article: "759777", slug: "marble-gray", name: "Marble Gray", look: "Marble", finish: "Glossy", group: 6 },
  { article: "784193", slug: "marble-yamuna-moka", name: "Marble Yamuna Moka", look: "Marble", finish: "Glossy", group: 6 },
  { article: "784192", slug: "marble-yamuna-opal", name: "Marble Yamuna Opal", look: "Marble", finish: "Glossy", group: 6 },
  { article: "777584", slug: "tundra-a", name: "Tundra A", look: "Marble", finish: "Glossy", group: 6 },
  { article: "777586", slug: "verde-alpi", name: "Verde Alpi", look: "Marble", finish: "Glossy", group: 6 },
  { article: "768762", slug: "yamuna", name: "Yamuna", look: "Marble", finish: "Glossy", group: 6 },
];

export const slabFacts = { size: '63" × 126" × 12 mm', sqft: 55.12 };

export const groupOf = (n: PriceGroup["group"]) => priceGroups.find((g) => g.group === n)!;
export const itemByArticle = (a: string) => priceItems.find((p) => p.article === a);
export const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Finish names as printed on the official price sheets. */
export const finishLabel: Record<PriceItem["finish"], string> = {
  Glossy: "Glossy Mirror",
  Matte: "Matte",
  Silk: "Matte Silk",
  Leather: "Matte Leather",
};
