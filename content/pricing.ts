/**
 * The article list: every design and finish we supply. No prices here or
 * anywhere in public code: they are held in the portal database and shown only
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

export const priceItems: PriceItem[] = [
  { article: "751224", slug: "color-black", name: "Color Black", look: "Color", finish: "Matte" },
  { article: "751212", slug: "color-white", name: "Color White", look: "Color", finish: "Matte" },
  { article: "777613", slug: "marfil", name: "Marfil", look: "Stone", finish: "Matte" },
  { article: "751236", slug: "stone-brown", name: "Stone Brown", look: "Stone", finish: "Matte" },
  { article: "759760", slug: "stone-gris", name: "Stone Gris", look: "Stone", finish: "Matte" },
  { article: "772948", slug: "bianco-lasa", name: "Bianco Lasa", look: "Marble", finish: "Matte" },
  { article: "772942", slug: "marble-capraia", name: "Marble Capraia", look: "Marble", finish: "Matte" },
  { article: "768755", slug: "yamuna", name: "Yamuna", look: "Marble", finish: "Matte" },
  { article: "791734", slug: "arena-conchiglia", name: "Arena Conchiglia", look: "Stone", finish: "Leather" },
  { article: "784098", slug: "stone-lucania", name: "Stone Lucania", look: "Stone", finish: "Leather" },
  { article: "791725", slug: "bronze-fantasy", name: "Bronze Fantasy", look: "Marble", finish: "Silk" },
  { article: "791728", slug: "dusty-rose", name: "Dusty Rose", look: "Marble", finish: "Leather" },
  { article: "780446", slug: "marble-aubisque", name: "Marble Aubisque", look: "Marble", finish: "Silk" },
  { article: "784197", slug: "marble-beryl", name: "Marble Beryl", look: "Marble", finish: "Silk" },
  { article: "784106", slug: "marble-brun", name: "Marble Brun", look: "Marble", finish: "Silk" },
  { article: "784104", slug: "marble-mahal", name: "Marble Mahal", look: "Marble", finish: "Silk" },
  { article: "784102", slug: "marble-yamuna-moka", name: "Marble Yamuna Moka", look: "Marble", finish: "Silk" },
  { article: "777615", slug: "marfil", name: "Marfil", look: "Stone", finish: "Glossy" },
  { article: "780437", slug: "pearl-travertine", name: "Pearl Travertine", look: "Stone", finish: "Silk" },
  { article: "791733", slug: "travertine-nut", name: "Travertine Nut", look: "Stone", finish: "Silk" },
  { article: "791731", slug: "solid-black", name: "Solid Black", look: "Color", finish: "Leather" },
  { article: "791690", slug: "apuano-oro", name: "Apuano Oro", look: "Marble", finish: "Glossy" },
  { article: "772951", slug: "bianco-lasa", name: "Bianco Lasa", look: "Marble", finish: "Glossy" },
  { article: "791727", slug: "dusty-rose", name: "Dusty Rose", look: "Marble", finish: "Glossy" },
  { article: "768760", slug: "eternal-gold-a", name: "Eternal Gold A", look: "Marble", finish: "Glossy" },
  { article: "768761", slug: "eternal-gold-b", name: "Eternal Gold B", look: "Marble", finish: "Glossy" },
  { article: "768749", slug: "marble-breach-a", name: "Marble Breach A", look: "Marble", finish: "Glossy" },
  { article: "772945", slug: "marble-capraia", name: "Marble Capraia", look: "Marble", finish: "Glossy" },
  { article: "759777", slug: "marble-gray", name: "Marble Gray", look: "Marble", finish: "Glossy" },
  { article: "784193", slug: "marble-yamuna-moka", name: "Marble Yamuna Moka", look: "Marble", finish: "Glossy" },
  { article: "784192", slug: "marble-yamuna-opal", name: "Marble Yamuna Opal", look: "Marble", finish: "Glossy" },
  { article: "777584", slug: "tundra-a", name: "Tundra A", look: "Marble", finish: "Glossy" },
  { article: "777586", slug: "verde-alpi", name: "Verde Alpi", look: "Marble", finish: "Glossy" },
  { article: "768762", slug: "yamuna", name: "Yamuna", look: "Marble", finish: "Glossy" },
];

export const slabFacts = { size: '63" × 126" × 12 mm', sqft: 55.12 };

export const itemByArticle = (a: string) => priceItems.find((p) => p.article === a);

/** Finish names as printed on the official price sheets. */
export const finishLabel: Record<PriceItem["finish"], string> = {
  Glossy: "Glossy Mirror",
  Matte: "Matte",
  Silk: "Matte Silk",
  Leather: "Matte Leather",
};
