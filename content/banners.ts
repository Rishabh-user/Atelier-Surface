/**
 * The four photos in each section page's banner, left to right. Keyed by the
 * page's breadcrumb label. On phones only the first two are shown.
 */
type Banner = [src: string, alt: string, position?: string][];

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
  sink: "White porcelain worktop with black veining",
  gold: "White porcelain countertop with gold veining",
  cooking: "Cooking on a golden marble-effect worktop",
};

export const banners: Record<string, Banner> = {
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
  Pricing: [["/img/kitchen-tall.jpg", "Stone-effect porcelain kitchen"], ["/hero/white-gold-marble.jpg", p.gold], ["/img/kitchen-island.jpg", p.island], ["/img/bath-vanity.jpg", p.vanity]],
  "Technical Resources": [["/img/facade.jpg", p.facade], ["/img/kitchen-tall.jpg", "Stone-effect porcelain kitchen"], ["/img/interior-stairs.jpg", p.stairs], ["/img/florim-italy.jpg", p.italy]],
  "Trade Program": [["/img/kitchen-island.jpg", p.island], ["/hero/kitchen-marble-wall.jpg", p.wall], ["/img/home-marble-table.jpg", p.marbleTable], ["/img/facade.jpg", p.facade]],
};
