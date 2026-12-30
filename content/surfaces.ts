import { designs, type Design, type Finish, type Look } from "@/content/designs";

export type { Finish, Look };

/** Homepage card shape, derived from the full design list. */
export type Surface = {
  slug: string;
  name: string;
  sku: string;
  look: Look;
  finish: Finish;
  origin: string;
  inspiredBy: string;
  palette: Design["palette"];
  href: string;
  image?: string;
};

const featured = [
  "verde-alpi",
  "marble-brun",
  "eternal-gold-a",
  "marble-breach-a",
  "marble-capraia",
  "yamuna",
  "bronze-fantasy",
  "apuano-oro",
  "dusty-rose",
  "marfil",
  "stone-brown",
  "color-black",
];

export const surfaces: Surface[] = featured.map((slug) => {
  const d = designs.find((x) => x.slug === slug)!;
  return {
    slug: d.slug,
    name: d.name,
    sku: d.codes[0].sku,
    look: d.look,
    finish: d.codes[0].finish,
    origin: d.region,
    inspiredBy: d.stone,
    palette: d.palette,
    href: d.href,
    image: d.image,
  };
});

export const designOrigins = [
  { part: "01", title: "Italy's Legendary Marbles", count: 9, line: "From the Alps to Tuscany's Apuan quarries and the hills of Verona.", swatch: "verde-alpi" },
  { part: "02", title: "Italy's Stone Heritage", count: 4, line: "Travertine, sandstone, tuff and slate that built Rome and Matera.", swatch: "marfil" },
  { part: "03", title: "Brazil's Quartzites", count: 7, line: "The Yamuna family and the drama of Taj Mahal quartzite.", swatch: "marble-brun" },
  { part: "04", title: "Spain, France & Turkey", count: 4, line: "Spanish cream and chocolate, Pyrenean marble, Anatolian travertine.", swatch: "stone-brown" },
  { part: "05", title: "Graphic Contrast & Solids", count: 4, line: "Black-and-white drama and solid colors that let veined slabs shine.", swatch: "marble-breach-a" },
];

export const contact = {
  address: "1395 Chattahoochee Avenue, Atlanta, GA 30318",
  phone: "678-395-7705",
  phoneHref: "tel:+16783957705",
  email: "hi@ateliersurfaces.com",
};
