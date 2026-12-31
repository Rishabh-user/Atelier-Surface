import DashboardShell, { type NavGroup } from "@/components/dashboard/DashboardShell";
import { collections } from "@/lib/cms/collections";
import type { Collection } from "@/lib/cms/defaults";
import type { User } from "@/lib/portal/auth";
import { roles, tiers } from "@/lib/portal/tiers";

const content = (key: Collection) => ({ label: collections[key].label, href: `/admin/${key}`, icon: key });

/** The sidebar entries each role can actually open. */
function menu(user: User): NavGroup[] {
  if (user.role === "customer")
    return [{ title: "Trade portal", items: [{ label: "Order slabs", href: "/portal", icon: "order" }, { label: "My orders", href: "/portal/orders", icon: "orders" }] }];

  const overview: NavGroup = { title: "Overview", items: [{ label: "Dashboard", href: "/admin", icon: "dashboard" }] };
  const operations: NavGroup["items"] = [{ label: "Orders", href: "/portal/orders", icon: "orders" }, { label: "Inventory", href: "/portal/admin/inventory", icon: "inventory" }];
  if (user.role === "warehouse") return [{ title: "Warehouse", items: operations }];

  const website: NavGroup[] = [
    { title: "Catalog", items: (["products", "sets", "parts", "brands", "applications"] as const).map(content) },
    { title: "Website", items: [...(["pages", "custom", "articles", "banners"] as const).map(content), { label: "Image library", href: "/admin/media", icon: "media" }, content("settings")] },
  ];
  if (user.role === "editor") return [overview, ...website];

  const sales: NavGroup = {
    title: "Sales",
    items: [
      ...operations,
      { label: "Price list", href: "/portal/admin/pricing", icon: "prices" },
      { label: "Accounts", href: "/portal/admin", icon: "accounts" },
      { label: "QuickBooks", href: "/portal/admin/quickbooks", icon: "quickbooks" },
      { label: "Messages", href: "/portal/admin/outbox", icon: "messages" },
    ],
  };
  return [overview, sales, ...website];
}

export default function DashboardFrame({ user, children }: { user: User; children: React.ReactNode }) {
  return (
    <DashboardShell groups={menu(user)} name={user.name} role={user.role === "customer" ? `${tiers[user.tier].label} pricing` : roles[user.role]}>
      {children}
    </DashboardShell>
  );
}
