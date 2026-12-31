import { currentUser } from "@/lib/portal/auth";
import { buildInvoice } from "@/lib/portal/quickbooks";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if ((await currentUser())?.role !== "manager") return new Response("Not found", { status: 404 });
  const invoice = await buildInvoice(Number((await params).id) || 0);
  if (!invoice || invoice.problems.length) return new Response("Not found", { status: 404 });
  return new Response(invoice.csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="quickbooks-WEB-${invoice.order.id}.csv"`,
      "cache-control": "no-store",
    },
  });
}
