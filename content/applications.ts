/**
 * One page per application. Technical statements come from the FLORIM 12 mm
 * figures already published on the site; confirm with FLORIM before adding more.
 */
export type ApplicationPage = {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  image: { src: string; alt: string };
  benefits: { t: string; c: string }[];
  plan: string[];
  designs: string[];
};

export const applicationPages: ApplicationPage[] = [
  {
    slug: "kitchen-countertops",
    name: "Kitchen countertops & islands",
    seo: { title: "Porcelain Countertops Georgia", description: "12 mm porcelain kitchen countertops and waterfall islands for Atlanta and Georgia projects. Heat resistant, never sealed, 63″ × 126″ slabs." },
    h1: "Porcelain kitchen countertops",
    lead: "Large slabs for islands, countertops, waterfall ends and full-height backsplashes.",
    image: { src: "/img/kitchen-island.jpg", alt: "Stone-effect porcelain island in a modern kitchen" },
    benefits: [
      { t: "Fewer seams", c: "One 63″ × 126″ slab covers most islands without a joint." },
      { t: "Heat and stains", c: "No resin binder to scorch, and 0.08% water absorption. Coffee, wine, oil and lemon wipe off." },
      { t: "No sealing routine", c: "The surface does not need yearly sealing. Seal exposed cut edges at fabrication." },
    ],
    plan: ["Choose an eased, chamfered or mitered edge; edges and corners are the vulnerable point.", "Overhangs up to 6″ can be unsupported; 6″ to 12″ need supports every 24″.", "Keep holes at least 2″ from the edge and reinforce around sink cut-outs."],
    designs: ["eternal-gold-a", "bianco-lasa", "verde-alpi", "marble-capraia"],
  },
  {
    slug: "bathrooms-showers",
    name: "Bathrooms & shower walls",
    seo: { title: "Porcelain Shower Walls Atlanta", description: "Large-format porcelain for shower walls, vanity tops and basins: non-porous surfaces with few grout lines, supplied in Atlanta." },
    h1: "Porcelain shower walls and bathrooms",
    lead: "Vanity tops, basins, shower walls and surrounds in one continuous material.",
    image: { src: "/img/bath-basin.jpg", alt: "Green marble-effect porcelain bathroom basin" },
    benefits: [
      { t: "Few grout lines", c: "Large panels replace many small tiles, leaving far fewer joints to clean." },
      { t: "Non-porous face", c: "Water absorption of 0.08%, with no resins or binders." },
      { t: "Matching pieces", c: "Use the same design on the vanity, niche and walls." },
    ],
    plan: ["Waterproofing sits behind the slab and is designed by the installer.", "Plan panel joints and niche cut-outs on the drawings before fabrication.", "Ask about slip resistance before using any finish on a floor."],
    designs: ["marfil", "yamuna", "marble-mahal", "color-white"],
  },
  {
    slug: "fireplace-cladding",
    name: "Fireplace cladding",
    seo: { title: "Porcelain Fireplace Cladding Atlanta", description: "Large-format porcelain fireplace surrounds and feature walls with few joints. Specify with Atelier Surfaces in Atlanta." },
    h1: "Porcelain fireplace cladding",
    lead: "Surrounds, hearth walls and feature walls with the movement of stone.",
    image: { src: "/hero/kitchen-marble-wall.jpg", alt: "Large veined porcelain feature wall" },
    benefits: [
      { t: "Large uninterrupted faces", c: "Full-height panels keep veining continuous with few joints." },
      { t: "Heat tolerant", c: "Fired above 2,100°F, with no visible change tested to 356°F (EN 12722)." },
      { t: "Light for its size", c: "About 6.1 lb per square foot, roughly a third of 3 cm stone." },
    ],
    plan: ["Follow the fireplace manufacturer's clearances and building code. The slab rating does not replace them.", "Confirm the substrate and adhesive suit the temperatures behind the cladding.", "Lay out veining on elevations before cutting."],
    designs: ["pearl-travertine", "stone-gris", "dusty-rose", "marble-gray"],
  },
  {
    slug: "outdoor-kitchens",
    name: "Outdoor kitchens",
    seo: { title: "Porcelain Outdoor Kitchen Countertops Georgia", description: "UV-stable porcelain slabs for outdoor kitchen countertops in Georgia: color does not fade or yellow in sunlight." },
    h1: "Porcelain for outdoor kitchens",
    lead: "Countertops and cladding that keep their color in Georgia sun.",
    image: { src: "/img/home-bar-shelf.jpg", alt: "Stone-effect porcelain outdoor counter and shelving" },
    benefits: [
      { t: "UV stable", c: "Color does not fade or yellow in sunlight." },
      { t: "Easy care", c: "Non-porous surface with no sealing routine." },
      { t: "Grill-side heat", c: "No resin binder to scorch. A trivet is still good practice." },
    ],
    plan: ["Design the base to stay level and drain; the slab needs continuous support.", "Allow for movement joints in long runs.", "Ask us to confirm the design and finish you want for outdoor exposure."],
    designs: ["stone-brown", "stone-gris", "arena-conchiglia", "stone-lucania"],
  },
  {
    slug: "facades",
    name: "Façades & exterior walls",
    seo: { title: "Architectural Porcelain Surfaces for Façades", description: "Large-format architectural porcelain for exterior cladding projects in Atlanta and Georgia. Specification support for architects." },
    h1: "Architectural porcelain façades",
    lead: "Large-format exterior cladding with stone looks and stable color.",
    image: { src: "/img/facade.jpg", alt: "Porcelain façade cladding on a building" },
    benefits: [
      { t: "Stable color", c: "UV-stable surfaces for exposed elevations." },
      { t: "Lower weight", c: "About 6.1 lb per square foot reduces load compared with thick stone." },
      { t: "Design continuity", c: "Carry one material from interior walls outdoors." },
    ],
    plan: ["Façade systems need engineering for wind load, anchoring and local code.", "Confirm the slab, system and fixing method with FLORIM before design development.", "Involve us early so technical documents reach the project team."],
    designs: ["stone-brown", "color-black", "stone-gris", "travertine-nut"],
  },
  {
    slug: "furniture-bars",
    name: "Bars, tables & furniture",
    seo: { title: "Porcelain Bar Tops & Table Surfaces", description: "Porcelain slabs for bar tops, tables and custom furniture in hospitality and residential projects, supplied in Atlanta." },
    h1: "Bars, tables and furniture",
    lead: "A thin, durable surface for hospitality and custom pieces.",
    image: { src: "/img/marble-table.jpg", alt: "Marble-effect porcelain dining table" },
    benefits: [
      { t: "Built for service", c: "Class A scratch resistance and very low absorption." },
      { t: "Slim profile", c: "12 mm thick, or mitered for a heavier look." },
      { t: "Lighter pieces", c: "About a third of the weight of 3 cm stone." },
    ],
    plan: ["Support tables with a frame; avoid large unsupported spans.", "Use eased or mitered edges on exposed corners.", "Lift by the edges and carry vertically."],
    designs: ["marble-brun", "apuano-oro", "solid-black", "tundra-a"],
  },
];

export const getApplication = (slug: string) => applicationPages.find((a) => a.slug === slug);
