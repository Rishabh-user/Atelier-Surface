/** The four browse sets from the Atelier Surfaces retail collection deck. */
export const designSets = [
  {
    id: "warm-neutrals",
    title: "Warm neutrals",
    line: "Soft cream, sand and taupe",
    slugs: ["pearl-travertine", "arena-conchiglia", "marfil", "marble-mahal", "marble-yamuna-opal", "stone-lucania", "yamuna"],
  },
  {
    id: "light-marble",
    title: "Light marble looks",
    line: "White backgrounds with fine to bold veining",
    slugs: ["eternal-gold-a", "eternal-gold-b", "bianco-lasa", "apuano-oro", "marble-capraia", "marble-breach-a", "color-white"],
  },
  {
    id: "deep-tones",
    title: "Deep tones",
    line: "Browns, charcoal and solid blacks",
    slugs: ["stone-brown", "marble-brun", "marble-gray", "marble-yamuna-moka", "stone-gris", "color-black", "solid-black"],
  },
  {
    id: "distinctive",
    title: "Distinctive patterns",
    line: "Greens, rose tones and expressive movement",
    slugs: ["verde-alpi", "bronze-fantasy", "dusty-rose", "marble-aubisque", "marble-beryl", "travertine-nut", "tundra-a"],
  },
] as const;

export type SetId = (typeof designSets)[number]["id"];
