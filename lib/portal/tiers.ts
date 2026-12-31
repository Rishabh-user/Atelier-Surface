/** The six customer pricing tiers. */
export const tiers = {
  retail: { label: "Retail", base: "msrp", off: 0, rule: "MSRP" },
  trade: { label: "Registered Trade", base: "msrp", off: 10, rule: "10% below MSRP" },
  preferred_trade: { label: "Preferred Trade", base: "msrp", off: 15, rule: "15% below MSRP" },
  fabricator: { label: "Fabricator", base: "net", off: 0, rule: "Fabricator net" },
  preferred_fabricator: { label: "Preferred Fabricator", base: "net", off: 3, rule: "3% below fabricator net" },
  strategic: { label: "Strategic Distributor", base: "net", off: 5, rule: "5% below fabricator net" },
} as const;

export type Tier = keyof typeof tiers;
export const isTier = (t: string): t is Tier => Object.hasOwn(tiers, t);

/** Price in cents for a tier, given that article's MSRP and net in cents. */
export const tierPrice = (tier: Tier, msrp: number, net: number) =>
  Math.round(((tiers[tier].base === "msrp" ? msrp : net) * (100 - tiers[tier].off)) / 100);

export const usd = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export const roles = { customer: "Customer", editor: "Content editor", warehouse: "Warehouse", manager: "Manager" } as const;
export type Role = keyof typeof roles;

export const orderStatus = {
  submitted: "Submitted",
  confirmed: "Confirmed",
  ready: "Ready",
  dispatched: "Dispatched",
  completed: "Completed",
  cancelled: "Cancelled",
} as const;
export type OrderStatus = keyof typeof orderStatus;

export const nextStatus: Record<OrderStatus, OrderStatus[]> = {
  submitted: ["confirmed", "cancelled"],
  confirmed: ["ready", "cancelled"],
  ready: ["dispatched", "cancelled"],
  dispatched: ["completed"],
  completed: [],
  cancelled: [],
};
