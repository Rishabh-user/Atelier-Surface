/** Site-wide text: contact details, menus, footer and the closing call to action. */
export const settingsDefaults = [
  {
    id: "contact",
    address: "1395 Chattahoochee Avenue, Atlanta, GA 30318",
    phone: "678-395-7705",
    email: "hi@ateliersurfaces.com",
  },
  {
    id: "header",
    tagline: "Premium architectural surfaces · Georgia",
    accountLabel: "Apply for a trade account",
    button: { label: "Request samples", href: "/contact?topic=samples" },
    links: [
      { label: "Products", href: "/collection" },
      { label: "Brands", href: "/brands" },
      { label: "Applications", href: "/applications" },
      { label: "Inspiration", href: "/inspiration" },
      { label: "Trade", href: "/trade" },
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    moreLinks: [
      { label: "Request trade pricing", href: "/contact?topic=trade" },
      { label: "Design Origins", href: "/design-origins" },
      { label: "Performance", href: "/performance" },
      { label: "Apply for a trade account", href: "/trade/apply" },
    ],
  },
  {
    id: "footer",
    intro: "Florim Stone porcelain slabs for kitchens, baths, fireplaces, interior walls and more. Made in Italy, supplied from Atlanta.",
    facts: ["12 mm porcelain", "63 × 126 in", "28 designs", "Made in Italy"],
    credit: "Photography courtesy of Florim.",
    copyright: "© Atelier Surfaces · Premium architectural surfaces · Georgia",
    columns: [
      { title: "Explore", links: [{ label: "Florim slabs", href: "/florim-slabs" }, { label: "Porcelain slabs", href: "/porcelain-slabs" }, { label: "Design origins", href: "/design-origins" }, { label: "Performance", href: "/performance" }, { label: "Applications", href: "/applications" }] },
      {
        title: "Buy & specify",
        links: [
          { label: "Quote basket", href: "/quote-basket" },
          { label: "Trade pricing", href: "/contact?topic=trade" },
          { label: "For fabricators", href: "/trade/fabricators" },
          { label: "For designers", href: "/trade/designers-architects" },
          { label: "For showrooms", href: "/trade/showrooms" },
          { label: "Request samples", href: "/contact?topic=samples" },
          { label: "Project quote", href: "/contact?topic=quote" },
          { label: "Trade program", href: "/trade" },
          { label: "Trade account", href: "/trade/apply" },
          { label: "Resources & downloads", href: "/resources" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Brands", href: "/brands" },
          { label: "Inspiration", href: "/inspiration" },
          { label: "Blog", href: "/blog" },
          { label: "FAQ", href: "/faq" },
          { label: "Contact", href: "/contact" },
          { label: "Visit us", href: "/visit" },
          { label: "Privacy policy", href: "/privacy" },
          { label: "Terms of use", href: "/terms" },
        ],
      },
    ],
  },
  {
    id: "cta",
    eyebrow: "Atelier Surfaces · Atlanta",
    title: "Bring exceptional surfaces to your next project.",
    copy: "Request samples, a project quote or trade pricing, or visit our Atlanta slab yard to select slabs in person.",
    button: { label: "Request samples", href: "/contact?topic=samples" },
  },
];

export type Link = { label: string; href: string };
export type Settings = {
  contact: { address: string; phone: string; email: string };
  header: { tagline: string; accountLabel: string; button: Link; links: Link[]; moreLinks: Link[] };
  footer: { intro: string; facts: string[]; credit: string; copyright: string; columns: { title: string; links: Link[] }[] };
  cta: { eyebrow: string; title: string; copy: string; button: Link };
};
