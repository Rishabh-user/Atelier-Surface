import * as React from "react";
import Link from "next/link";

import { logout } from "@/app/portal/actions";
import { portalEnabled, type User } from "@/lib/portal/auth";
import { readFlash } from "@/lib/portal/flash";
import { orderStatus, roles, tiers, type OrderStatus } from "@/lib/portal/tiers";

export const field = "w-full border border-line bg-off-white px-3 py-2.5 text-[15px] text-ink outline-none focus:border-forest";
export const small = "border border-line bg-off-white px-2 py-1.5 text-[14px] outline-none focus:border-forest";

export function Label({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-sage">{text}</span>
      {children}
    </label>
  );
}

export const Badge = ({ status }: { status: OrderStatus }) => <span className="border border-forest px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-forest">{orderStatus[status]}</span>;

type Cell = React.ReactElement<{ children?: React.ReactNode; "data-label"?: string }>;

/** Cells grouped in a fragment (e.g. `money && <>…</>`) are unpacked so each gets its own label. */
const cells = (node: React.ReactNode): Cell[] =>
  (React.Children.toArray(node) as Cell[]).flatMap((c) => (c.type === React.Fragment ? cells(c.props.children) : [c]));

/** Each cell carries its column name, which phones show beside the value (see .stack-table). */
export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  const rows = React.Children.map(children, (row) =>
    React.isValidElement<{ children?: React.ReactNode }>(row)
      ? React.cloneElement(
          row,
          undefined,
          cells(row.props.children).map((cell, i) =>
            React.cloneElement(cell, { "data-label": head[i] }, <span>{cell.props.children}</span>),
          ),
        )
      : row,
  );
  return (
    <div className="overflow-x-auto">
      <table className="stack-table w-full min-w-[640px] border-collapse text-left text-[14px] [&_td]:border-b [&_td]:border-line [&_td]:py-3 [&_td]:pr-4">
        <thead>
          <tr>{head.map((h) => <th key={h} className="eyebrow border-b border-ink/30 py-3 pr-4 font-normal text-sage">{h}</th>)}</tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

export function Unavailable() {
  return (
    <p className="mx-auto max-w-[560px] px-6 py-24 text-center text-[17px] leading-[1.8]">
      Online accounts are not open yet. <Link href="/contact?topic=trade" className="text-link text-ink">Contact us</Link> for trade pricing and orders.
    </p>
  );
}

/** Page frame for the signed-in portal and the sign-in screens. */
export async function Shell({ title, user, children }: { title: string; user?: User; children: React.ReactNode }) {
  if (!portalEnabled) return <Unavailable />;
  const flash = await readFlash();
  const nav: [string, string][] = !user
    ? []
    : user.role === "customer"
      ? [["Order slabs", "/portal"], ["My orders", "/portal/orders"]]
      : [
          ["Orders", "/portal/orders"],
          ["Inventory", "/portal/admin/inventory"],
          ...(user.role === "manager"
            ? ([["Accounts", "/portal/admin"], ["Price list", "/portal/admin/pricing"], ["QuickBooks", "/portal/admin/quickbooks"], ["Messages", "/portal/admin/outbox"]] as [string, string][])
            : []),
        ];
  return (
    <section className="px-[var(--edge)] py-10 lg:py-14">
      {user && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <nav aria-label="Portal" className="flex flex-wrap gap-x-7 gap-y-2">
            {nav.map(([l, h]) => <Link key={h} href={h} className="text-link text-ink">{l}</Link>)}
          </nav>
          <form action={logout} className="flex flex-wrap items-center gap-4 text-[13px] text-sage">
            <span>
              {user.name} · {user.role === "customer" ? `${tiers[user.tier].label} pricing` : roles[user.role]}
            </span>
            <button className="text-link text-ink">Sign out</button>
          </form>
        </div>
      )}
      <h1 className="display-h2 mb-8">{title}</h1>
      {flash && (
        <p role="status" className={`mb-8 border-l-2 bg-ivory px-5 py-4 text-[15px] ${flash.error ? "border-destructive text-destructive" : "border-forest text-forest"}`}>
          {flash.message}
        </p>
      )}
      {children}
    </section>
  );
}
