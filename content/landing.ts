/**
 * Draft text for the customer landing pages. Edit the words here; the layout is
 * components/site/LandingPage.tsx.
 */
export type Landing = {
  path: string;
  crumb: string;
  parent?: { label: string; href: string };
  eyebrow: string;
  title: string;
  lead: string;
  heading: string;
  points: { t: string; c: string }[];
  actions: [primary: { label: string; href: string }, secondary: { label: string; href: string }];
  seo: { title: string; description: string };
};

const trade = { label: "Trade Program", href: "/trade" };

export const landing = {
  fabricators: {
    path: "/trade/fabricators",
    crumb: "Fabricators",
    parent: trade,
    eyebrow: "For countertop fabricators",
    title: "Slab supply for your shop.",
    lead: "Porcelain countertop material from a Georgia distributor: samples, project pricing and support for your jobs.",
    heading: "Bring us a live project.",
    points: [
      { t: "Project pricing", c: "Send dimensions, finish and slab count. We confirm availability and price the material." },
      { t: "Large-format slabs", c: "63″ × 126″, 12 mm porcelain that covers most islands without a seam." },
      { t: "Slab selection", c: "Visit our Atlanta slab yard and choose material for the job." },
    ],
    actions: [{ label: "Apply for a trade account", href: "/trade/apply" }, { label: "Request trade pricing", href: "/contact?topic=trade" }],
    seo: { title: "Porcelain Slab Supply for Fabricators", description: "Wholesale porcelain countertop slabs for Georgia fabricators: project quotes, trade accounts, samples and slab selection in Atlanta." },
  },
  designers: {
    path: "/trade/designers-architects",
    crumb: "Designers & architects",
    parent: trade,
    eyebrow: "For designers and architects",
    title: "Specify with confidence.",
    lead: "Samples, specifications and project consultation for residential and commercial work.",
    heading: "Support from concept to handoff.",
    points: [
      { t: "Samples", c: "Compare color, movement and finish with your project materials." },
      { t: "Specifications", c: "Slab sizes, finishes and performance data for your drawings." },
      { t: "Referral program", c: "Eligible specifiers can register a project and receive a referral fee." },
    ],
    actions: [{ label: "Request samples", href: "/contact?topic=samples" }, { label: "Book a consultation", href: "/contact?topic=consultation" }],
    seo: { title: "Porcelain Surfaces for Designers", description: "Samples, specifications and consultation on large-format porcelain surfaces for Georgia designers and architects." },
  },
  showrooms: {
    path: "/trade/showrooms",
    crumb: "Showrooms",
    parent: trade,
    eyebrow: "For kitchen and bath showrooms",
    title: "Surfaces your clients can see.",
    lead: "Displays, samples and dealer support for kitchen and bath professionals.",
    heading: "Add porcelain slabs to your offer.",
    points: [
      { t: "Samples and displays", c: "Tools that help your clients choose with confidence." },
      { t: "Trade pricing", c: "Apply for a dealer account or ask for pricing on a project." },
      { t: "Slab-yard visits", c: "Send clients to see the full slab in Atlanta, by appointment." },
    ],
    actions: [{ label: "Apply for a trade account", href: "/trade/apply" }, { label: "Request trade pricing", href: "/contact?topic=trade" }],
    seo: { title: "Porcelain Slabs for Kitchen and Bath Showrooms", description: "Dealer accounts, samples and displays of premium porcelain slabs for Georgia kitchen and bath showrooms." },
  },
  visit: {
    path: "/visit",
    crumb: "Visit us",
    eyebrow: "Atlanta slab yard",
    title: "See the slab in person.",
    lead: "Slab selection is by appointment. Tell us what you are working on and we will have your shortlisted designs ready.",
    heading: "Plan your visit.",
    points: [
      { t: "Address", c: "1395 Chattahoochee Avenue, Atlanta, GA 30318." },
      { t: "Call or email", c: "678-395-7705 · hi@ateliersurfaces.com" },
      { t: "What to bring", c: "Drawings or measurements, and cabinet, flooring or paint samples." },
    ],
    actions: [{ label: "Plan a slab-yard visit", href: "/contact?topic=visit" }, { label: "Get directions", href: "https://www.google.com/maps/search/?api=1&query=1395+Chattahoochee+Avenue+Atlanta+GA+30318" }],
    seo: { title: "Visit Our Atlanta Porcelain Slab Yard", description: "Plan an appointment to view porcelain slabs at Atelier Surfaces, 1395 Chattahoochee Avenue, Atlanta, GA 30318." },
  },
} satisfies Record<string, Landing>;
