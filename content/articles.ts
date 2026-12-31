/**
 * Educational articles. DRAFTS for Atelier to review. Technical figures are the
 * FLORIM 12 mm figures already published on the site.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  sections: { h: string; p: string[] }[];
  related: { label: string; href: string };
};

export const published = "2026-12-23";

export const articles: Article[] = [
  {
    slug: "porcelain-vs-quartz-countertops",
    title: "Porcelain vs. quartz countertops",
    description: "How large-format porcelain and engineered quartz differ on heat, sunlight, weight, maintenance and edges.",
    image: { src: "/img/kitchen-worktop.jpg", alt: "Porcelain countertop with sink and hob" },
    sections: [
      { h: "What each material is", p: ["Porcelain slabs are mineral material fired at very high temperature; FLORIM stone is fired above 2,100°F. Engineered quartz is crushed quartz held together with a resin binder."] },
      { h: "Heat and sunlight", p: ["The resin in quartz can scorch or discolor under a hot pan, and can fade or yellow in sunlight. Porcelain has no resin and is UV stable, so it can be used indoors and out."] },
      { h: "Care", p: ["Both are non-porous and need no sealing. FLORIM stone absorbs 0.08% water."] },
      { h: "Weight and edges", p: ["A 12 mm porcelain slab weighs about 6.1 lb per square foot; 3 cm quartz is about 20 lb. Quartz edge chips are usually easier to repair, while a porcelain repair may show, so porcelain needs an eased or mitered edge."] },
      { h: "Which to choose", p: ["Choose porcelain for heat, sun, low weight and stone-like design on large faces. Choose quartz if easily repaired edges matter most. Brands vary, so compare the data sheets for the exact products."] },
    ],
    related: { label: "Performance figures", href: "/performance" },
  },
  {
    slug: "benefits-of-large-format-porcelain",
    title: "Benefits of large-format porcelain slabs",
    description: "Why a 63″ × 126″ slab changes design and installation: fewer joints, continuous veining and lower weight.",
    image: { src: "/img/home-marble-table.jpg", alt: "Marble-effect porcelain table top" },
    sections: [
      { h: "Fewer joints", p: ["A 63″ × 126″ slab gives about 55 square feet of usable surface. Most islands need no seam, and walls need far fewer joints than tile."] },
      { h: "Continuous design", p: ["Veining runs across a whole face, so a feature wall or backsplash reads as one piece."] },
      { h: "Lower weight", p: ["At about 6.1 lb per square foot, 12 mm porcelain is roughly a third of the weight of 3 cm granite or quartz."] },
      { h: "What it asks of the fabricator", p: ["Large thin slabs need the right handling, tooling and support. Lift by the edges, never with steel cables or chains, and follow the manufacturer's cutting guidance."] },
    ],
    related: { label: "Browse the collection", href: "/collection" },
  },
  {
    slug: "porcelain-kitchen-countertops",
    title: "Porcelain kitchen countertops: what to know",
    description: "Edges, overhangs, sinks and daily use: a practical guide to porcelain kitchen countertops.",
    image: { src: "/img/kitchen-island.jpg", alt: "Porcelain kitchen island" },
    sections: [
      { h: "Daily use", p: ["Hot pans, wine, oil and lemon are well tolerated. Use a cutting board to protect your knives, and a trivet as good practice."] },
      { h: "Edges", p: ["Edges and corners are the weak point of any stone countertop. Choose a chamfer, bullnose or miter."] },
      { h: "Overhangs and cut-outs", p: ["Up to 6″ can be unsupported, and 6″ to 12″ needs supports every 24″. Holes belong at least 2″ from the edge, with reinforcement around sinks."] },
      { h: "Choosing a finish", p: ["Glossy Mirror reflects light and shows depth. Matte and Matte Silk are quieter. Matte Leather adds texture. View the slab in your own light before deciding."] },
    ],
    related: { label: "Kitchen countertops", href: "/applications/kitchen-countertops" },
  },
  {
    slug: "porcelain-shower-walls-bathrooms",
    title: "Porcelain shower walls and bathrooms",
    description: "How large porcelain panels work on shower walls and vanities, and what to plan before installation.",
    image: { src: "/img/bath-basin.jpg", alt: "Porcelain bathroom basin" },
    sections: [
      { h: "Why panels instead of tile", p: ["A few large panels mean very few grout lines, which are the hardest part of a shower to keep clean."] },
      { h: "Waterproofing still matters", p: ["The slab face absorbs very little water, but the wall behind it needs a complete waterproofing system from the installer."] },
      { h: "Plan the cuts", p: ["Set out valves, niches and joints on elevations first. Check access too: a large panel has to reach the room."] },
      { h: "Floors", p: ["Ask about slip resistance for the exact design and finish before using it underfoot."] },
    ],
    related: { label: "Bathrooms and showers", href: "/applications/bathrooms-showers" },
  },
  {
    slug: "porcelain-fireplace-cladding",
    title: "Porcelain fireplace cladding",
    description: "Designing a porcelain fireplace surround: layout, clearances and materials behind the slab.",
    image: { src: "/hero/kitchen-marble-wall.jpg", alt: "Veined porcelain feature wall" },
    sections: [
      { h: "The design case", p: ["Full-height panels give a fireplace the presence of a single block of stone, at a fraction of the weight."] },
      { h: "Heat", p: ["The slab is fired above 2,100°F and tested with no visible change to 356°F (EN 12722). The fireplace maker's clearances and local code still govern the installation."] },
      { h: "Behind the slab", p: ["Substrate, adhesive and framing must all be rated for the heat they will see."] },
      { h: "Layout", p: ["Draw the elevation with veining and joints before fabrication, and approve it with the client."] },
    ],
    related: { label: "Fireplace cladding", href: "/applications/fireplace-cladding" },
  },
  {
    slug: "porcelain-outdoor-kitchens",
    title: "Porcelain for outdoor kitchens",
    description: "Why UV-stable porcelain suits outdoor kitchens, and how to support and detail it.",
    image: { src: "/img/home-bar-shelf.jpg", alt: "Porcelain counter outdoors with planting" },
    sections: [
      { h: "Sun", p: ["Porcelain color does not fade or yellow in sunlight, unlike resin-bound surfaces."] },
      { h: "Spills and cleaning", p: ["The non-porous face wipes clean and needs no sealing."] },
      { h: "Structure", p: ["Outdoor bases move and get wet. Provide level, continuous support, drainage and movement joints."] },
      { h: "Choosing a design", p: ["Confirm that the design and finish are suitable for your exposure, and look at a sample in full sun for glare and temperature to the touch."] },
    ],
    related: { label: "Outdoor kitchens", href: "/applications/outdoor-kitchens" },
  },
  {
    slug: "porcelain-care-and-durability",
    title: "Porcelain maintenance and durability",
    description: "Cleaning, scratch and impact resistance: how to care for a porcelain surface.",
    image: { src: "/img/kitchen-tall.jpg", alt: "Porcelain kitchen surfaces" },
    sections: [
      { h: "Cleaning", p: ["Warm water and a mild cleaner handle daily use. No yearly sealing is needed."] },
      { h: "Scratches and stains", p: ["FLORIM stone has Class A scratch resistance (EN 15186) and 0.08% water absorption."] },
      { h: "Impact", p: ["A flat, bonded surface normally tolerates a dropped pan from a few inches. Edges and corners can chip."] },
      { h: "Repairs", p: ["Small chips can be filled, but a repair may remain visible. Ask your fabricator about touch-up resin."] },
    ],
    related: { label: "Frequently asked questions", href: "/faq" },
  },
  {
    slug: "surface-design-trends-2027",
    title: "Surface design ideas for 2027 projects",
    description: "Directions we see in the collection: warm neutrals, bold veining, deep tones and one material across rooms.",
    image: { src: "/img/home-living-room.jpg", alt: "Elegant living room interior" },
    sections: [
      { h: "Warm neutrals", p: ["Travertine and soft limestone looks give calm rooms texture without contrast."] },
      { h: "Expressive veining", p: ["Gold-veined whites and green marbles work as the single focal point of a kitchen or wall."] },
      { h: "Deep tones", p: ["Browns, charcoals and solid black frame timber and metal well, especially in matte."] },
      { h: "One material, several surfaces", p: ["Carrying a slab from countertop to backsplash and wall makes small rooms feel larger."] },
    ],
    related: { label: "Browse by palette", href: "/collection" },
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
