/**
 * The photos in each inner page's banner, left to right, keyed by the page's
 * address. These are the starting set: change them in /admin under Banners.
 */
export type Panel = [src: string, alt: string, position?: string];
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
  "/applications/kitchen-countertops": kitchen,
  "/applications/bathrooms-showers": bathroom,
  "/applications/fireplace-cladding": fireplace,
  "/applications/outdoor-kitchens": outdoor,
  "/applications/facades": exterior,
  "/applications/furniture-bars": furniture,
  "/blog/crystalline-silica-countertops": kitchen,
  "/blog/why-florim-stone": material,
  "/blog/specifying-porcelain-slabs": care,
  "/blog/choosing-a-porcelain-slab-supplier": furniture,
  "/blog/italian-design-florim-stone": exterior,
  "/blog/porcelain-commercial-hospitality": interiors,
  "/brands/florim": material,
  "/florim-slabs": material,
  "/porcelain-slabs": interiors,
  "/trade/fabricators": kitchen,
  "/trade/designers-architects": interiors,
  "/trade/showrooms": material,
  "/visit": fireplace,
  "/trade/apply": furniture,
  "/quote-basket": material,
  "/privacy": interiors,
  "/terms": exterior,
  "/about": [["/img/florim-italy.jpg", p.italy], ["/img/home-living-room.jpg", p.living], ["/img/kitchen-island.jpg", p.island], ["/img/facade.jpg", p.facade]],
  "/applications": [["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/bath-basin.jpg", p.basin], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-dining-table.jpg", p.dining]],
  "/blog": [["/img/home-kitchen-backsplash.jpg", p.backsplash], ["/img/bath-vanity.jpg", p.vanity], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/interior-stairs.jpg", p.stairs]],
  "/brands": [["/img/florim-italy.jpg", p.italy], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-living-room.jpg", p.living]],
  "/collection": [["/hero/white-gold-marble.jpg", p.gold], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/bath-basin.jpg", p.basin], ["/hero/black-white-marble-basin.jpg", p.sink]],
  "/contact": [["/img/home-living-room.jpg", p.living], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-dining-table.jpg", p.dining], ["/img/kitchen-island.jpg", p.island]],
  "/design-origins": [["/img/marble-table.jpg", p.table], ["/img/home-rooftop-pool.jpg", p.pool], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/interior-stairs.jpg", p.stairs]],
  "/faq": [["/img/interior-stairs.jpg", p.stairs], ["/img/home-kitchen-backsplash.jpg", p.backsplash], ["/img/home-basin.jpg", "White porcelain integrated basin"], ["/img/home-lounge.jpg", p.lounge]],
  "/inspiration": [["/img/home-lounge.jpg", p.lounge], ["/img/home-rooftop-pool.jpg", p.pool], ["/img/home-dining-table.jpg", p.dining], ["/img/home-bar-shelf.jpg", p.shelf]],
  "/performance": [["/hero/black-white-marble-basin.jpg", p.sink], ["/hero/golden-marble-kitchen.jpg", p.cooking], ["/img/facade.jpg", p.facade], ["/img/home-rooftop-pool.jpg", p.pool]],
  "/resources": [["/img/facade.jpg", p.facade], ["/img/kitchen-tall.jpg", "Stone-effect porcelain kitchen"], ["/img/interior-stairs.jpg", p.stairs], ["/img/florim-italy.jpg", p.italy]],
  "/trade": [["/img/kitchen-island.jpg", p.island], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/facade.jpg", p.facade]],
  Brands: material,
};
