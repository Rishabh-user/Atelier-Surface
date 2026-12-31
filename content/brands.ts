/**
 * Brands and materials we supply. To add a manufacturer or a material such as
 * quartz: add a brand here and tag its designs in content/catalog.ts. Only add
 * brands whose agreement is signed: everything here is public.
 */
export type Brand = {
  slug: string;
  name: string;
  material: string;
  madeIn: string;
  thicknesses: string[];
  size: string;
  summary: string;
  intro: string[];
  specs: { label: string; value: string }[];
  image: { src: string; alt: string };
  seo: { title: string; description: string };
};

export const brands: Brand[] = [
  {
    slug: "florim",
    name: "FLORIM stone",
    material: "Porcelain",
    madeIn: "Italy",
    thicknesses: ["12 mm"],
    size: "63″ × 126″ (160 × 320 cm)",
    summary: "Italian large-format porcelain slabs in marble, stone and solid-color looks.",
    intro: [
      "FLORIM stone is a collection of large-format porcelain slabs made in Italy. Atelier Surfaces supplies 28 designs to designers, fabricators, builders and homeowners from Atlanta.",
      "The slabs are 12 mm thick and mesh-backed, for kitchen countertops, bathroom surfaces, fireplaces, walls, furniture and more.",
    ],
    specs: [
      { label: "Slab size", value: "63″ × 126″ (160 × 320 cm)" },
      { label: "Thickness", value: "12 mm (½″), mesh-backed" },
      { label: "Usable surface", value: "About 55 sq ft per slab" },
      { label: "Weight", value: "About 6.1 lb per sq ft" },
      { label: "Water absorption", value: "0.08%" },
      { label: "Scratch resistance", value: "Class A (UNI EN 15186)" },
      { label: "Heat", value: "No visible change tested to 356°F (EN 12722)" },
      { label: "Finishes", value: "Glossy Mirror, Matte, Matte Silk, Matte Leather (varies by design)" },
    ],
    image: { src: "/img/florim-italy.jpg", alt: "Florim production site in Italy" },
    seo: {
      title: "FLORIM Porcelain Atlanta: Large-Format Slabs",
      description: "FLORIM stone porcelain slabs in Atlanta: 28 designs, 63″ × 126″, 12 mm, made in Italy. Samples and quotes from Atelier Surfaces.",
    },
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);

/** FLORIM has its own landing page; other brands use the brand template. */
export const brandHref = (slug: string) => (slug === "florim" ? "/florim-slabs" : `/brands/${slug}`);
