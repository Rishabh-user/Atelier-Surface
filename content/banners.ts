import { getProduct, products } from "@/content/catalog";

/**
 * The four panels in each inner page's banner, left to right. Keyed by the
 * page's last breadcrumb label. On phones only the first two are shown.
 * A panel with a caption is a named slab, linked when it is another design.
 */
export type Panel = [src: string, alt: string, position?: string, caption?: string, href?: string];
type Banner = Panel[];

const p = {
  wall: "Kitchen with a veined porcelain wall and island",
  island: "Stone-effect porcelain kitchen island",
  marbleTable: "Marble-effect porcelain island seen from above",
  dining: "Dining table on a marble-effect porcelain floor",
  living: "Bright living room with a porcelain floor",
  lounge: "Warmly lit lounge",
  pool: "Rooftop pool clad in veined porcelain",
  facade: "Porcelain-clad building façade",
  stairs: "Interior with a stone-effect porcelain floor",
  basin: "Porcelain washbasin with green stone-effect walls",
  vanity: "Stone-effect porcelain vanity",
  backsplash: "Kitchen with a terrazzo-effect porcelain backsplash",
  shelf: "Dark porcelain bar shelving with plants",
  table: "Table set on a marble-effect porcelain top",
  italy: "Florim production site in Italy",
  tall: "Stone-effect porcelain kitchen",
  bowl: "White porcelain integrated basin",
  top: "Porcelain countertop with cooktop and faucet",
  topHome: "Porcelain countertop in a home kitchen",
  sink: "White porcelain countertop with black veining",
  gold: "White porcelain countertop with gold veining",
  cooking: "Cooking on a golden marble-effect countertop",
};

const kitchen: Banner = [["/img/kitchen-island.jpg", p.island], ["/img/kitchen-worktop.jpg", p.top], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/home-kitchen-backsplash.jpg", p.backsplash]];
const bathroom: Banner = [["/img/bath-basin.jpg", p.basin], ["/img/bath-vanity.jpg", p.vanity], ["/hero/black-white-marble-basin.jpg", p.sink], ["/img/home-basin.jpg", p.bowl]];
const fireplace: Banner = [["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-lounge.jpg", p.lounge], ["/img/home-living-room.jpg", p.living], ["/img/interior-stairs.jpg", p.stairs]];
const outdoor: Banner = [["/img/home-bar-shelf.jpg", p.shelf], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/facade.jpg", p.facade], ["/img/home-dining-table.jpg", p.dining]];
const exterior: Banner = [["/img/facade.jpg", p.facade], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/florim-italy.jpg", p.italy], ["/img/interior-stairs.jpg", p.stairs]];
const furniture: Banner = [["/img/marble-table.jpg", p.table], ["/img/home-bar-shelf.jpg", p.shelf], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/home-dining-table.jpg", p.dining]];
const material: Banner = [["/img/home-marble-table.jpg", p.marbleTable], ["/img/kitchen-tall.jpg", p.tall], ["/hero/white-gold-marble.jpg", p.gold], ["/img/home-living-room.jpg", p.living]];
const interiors: Banner = [["/img/home-living-room.jpg", p.living], ["/img/kitchen-tall.jpg", p.tall], ["/img/bath-vanity.jpg", p.vanity], ["/img/home-lounge.jpg", p.lounge]];
const care: Banner = [["/img/home-kitchen-worktop.jpg", p.topHome], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/home-basin.jpg", p.bowl], ["/img/kitchen-tall.jpg", p.tall]];

export const banners: Record<string, Banner> = {
  "Kitchen countertops & islands": kitchen,
  "Bathrooms & shower walls": bathroom,
  "Fireplace cladding": fireplace,
  "Outdoor kitchens": outdoor,
  "Façades & exterior walls": exterior,
  "Bars, tables & furniture": furniture,
  "Porcelain vs. quartz countertops": kitchen,
  "Benefits of large-format porcelain slabs": material,
  "Porcelain kitchen countertops: what to know": kitchen,
  "Porcelain shower walls and bathrooms": bathroom,
  "Porcelain fireplace cladding": fireplace,
  "Porcelain for outdoor kitchens": outdoor,
  "Porcelain maintenance and durability": care,
  "Surface design ideas for 2027 projects": interiors,
  "FLORIM stone": material,
  Fabricators: kitchen,
  "Designers & architects": interiors,
  Showrooms: material,
  "Visit us": fireplace,
  Apply: furniture,
  "Quote Basket": material,
  "Privacy Policy": interiors,
  "Terms of Use": exterior,
  About: [["/img/florim-italy.jpg", p.italy], ["/img/home-living-room.jpg", p.living], ["/img/kitchen-island.jpg", p.island], ["/img/facade.jpg", p.facade]],
  Applications: [["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/bath-basin.jpg", p.basin], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-dining-table.jpg", p.dining]],
  Blog: [["/img/home-kitchen-backsplash.jpg", p.backsplash], ["/img/bath-vanity.jpg", p.vanity], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/interior-stairs.jpg", p.stairs]],
  Brands: [["/img/florim-italy.jpg", p.italy], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-living-room.jpg", p.living]],
  Collection: [["/hero/white-gold-marble.jpg", p.gold], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/bath-basin.jpg", p.basin], ["/hero/black-white-marble-basin.jpg", p.sink]],
  Contact: [["/img/home-living-room.jpg", p.living], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-dining-table.jpg", p.dining], ["/img/kitchen-island.jpg", p.island]],
  "Design Origins": [["/img/marble-table.jpg", p.table], ["/img/home-rooftop-pool.jpg", p.pool], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/interior-stairs.jpg", p.stairs]],
  FAQ: [["/img/interior-stairs.jpg", p.stairs], ["/img/home-kitchen-backsplash.jpg", p.backsplash], ["/img/home-basin.jpg", "White porcelain integrated basin"], ["/img/home-lounge.jpg", p.lounge]],
  Inspiration: [["/img/home-lounge.jpg", p.lounge], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-dining-table.jpg", p.dining], ["/img/home-bar-shelf.jpg", p.shelf]],
  Performance: [["/hero/black-white-marble-basin.jpg", p.sink], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/facade.jpg", p.facade], ["/img/home-rooftop-pool.jpg", p.pool]],
  "Technical Resources": [["/img/facade.jpg", p.facade], ["/img/kitchen-tall.jpg", "Stone-effect porcelain kitchen"], ["/img/interior-stairs.jpg", p.stairs], ["/img/florim-italy.jpg", p.italy]],
  "Trade Program": [["/img/kitchen-island.jpg", p.island], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/facade.jpg", p.facade]],
};

/** Four named slabs: the given designs first, filled up from the rest of the catalog. */
export function slabPanels(slugs: string[], currentSlug?: string): Banner {
  const start = Math.max(0, products.findIndex((d) => d.slug === slugs[0]));
  const rest = [...products.slice(start), ...products.slice(0, start)].map((d) => d.slug);
  return [...new Set([...slugs, ...rest])]
    .map((slug) => getProduct(slug))
    .filter((d) => d?.image)
    .slice(0, 4)
    .map((d) => [d!.image!, `${d!.name} porcelain slab`, undefined, d!.name, d!.slug === currentSlug ? undefined : d!.href]);
}
