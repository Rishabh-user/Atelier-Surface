/**
 * QuickBooks dry run. Builds what would be sent for an order and reports
 * problems. Nothing here talks to QuickBooks.
 */
import { articleNames } from "@/lib/portal/catalog";
import { all, get } from "@/lib/portal/db";
import type { Order } from "@/lib/portal/orders";

const cell = (v: string | number) => {
  const s = String(v);
  // Quote, and neutralise values a spreadsheet would run as a formula.
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function buildInvoice(orderId: number) {
  const articleName = await articleNames();
  const order = await get<Order & { email: string; company: string; name: string }>(
    "select o.*, u.email, u.company, u.name from orders o join users u on u.id = o.user_id where o.id = ?",
    orderId,
  );
  if (!order) return null;
  const lines = await all<{ article: string; qty: number; unit_price: number; item: string | null }>(
    "select l.article, l.qty, l.unit_price, q.item from order_lines l left join qb_items q on q.article = l.article where l.order_id = ?",
    orderId,
  );
  const problems = lines.filter((l) => !l.item).map((l) => `${articleName(l.article)} (${l.article}) is not matched to a QuickBooks item.`);
  const header = ["InvoiceNo", "Customer", "InvoiceDate", "PONumber", "Item", "Description", "Quantity", "Rate", "Amount"];
  const rows = lines.map((l) => [
    `WEB-${order.id}`, order.company || order.name, order.created_at.slice(0, 10), order.po, l.item ?? "", articleName(l.article),
    l.qty, (l.unit_price / 100).toFixed(2), ((l.unit_price * l.qty) / 100).toFixed(2),
  ]);
  return { order, problems, csv: [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n") };
}
