import { catalogFor, articleName } from "@/lib/portal/catalog";
import { all, get, run, transaction } from "@/lib/portal/db";
import { nextStatus, type OrderStatus, type Role, type Tier } from "@/lib/portal/tiers";

export type Order = {
  id: number; user_id: number; po: string; method: "delivery" | "pickup"; requested_date: string; confirmed_date: string;
  address: string; notes: string; referral: string; tier: Tier; status: OrderStatus; created_at: string;
};

export type NewOrder = Pick<Order, "po" | "method" | "requested_date" | "address" | "notes" | "referral"> & { lines: { article: string; qty: number }[] };

/** Prices come from the server, never from the form. Stock is reserved in the same transaction. */
export function placeOrder(user: { id: number; tier: Tier }, o: NewOrder): number {
  return transaction(() => {
    const catalog = new Map(catalogFor(user).map((c) => [c.article, c]));
    if (!o.lines.length) throw new Error("Choose at least one slab.");
    const id = Number(
      run(
        "insert into orders (user_id, po, method, requested_date, address, notes, referral, tier) values (?, ?, ?, ?, ?, ?, ?, ?)",
        user.id, o.po, o.method, o.requested_date, o.address, o.notes, o.referral, user.tier,
      ).lastInsertRowid,
    );
    for (const { article, qty } of o.lines) {
      const c = catalog.get(article);
      if (!c || c.price === null) throw new Error(`${articleName(article)} has no price yet. Please contact us.`);
      const held = run("update stock set reserved = reserved + ? where article = ? and on_hand - reserved >= ?", qty, article, qty);
      if (!held.changes) throw new Error(`Only ${c.available} of ${articleName(article)} available.`);
      run("insert into order_lines (order_id, article, qty, unit_price) values (?, ?, ?, ?)", id, article, qty, c.price);
    }
    run("insert into order_events (order_id, status, user_id) values (?, 'submitted', ?)", id, user.id);
    return id;
  });
}

export function moveOrder(orderId: number, to: OrderStatus, actor: { id: number; role: Role }, note: string, date: string) {
  transaction(() => {
    const o = get<Order>("select * from orders where id = ?", orderId);
    if (!o || !nextStatus[o.status].includes(to)) throw new Error("That change is not possible for this order.");
    if (actor.role === "customer" && !(o.user_id === actor.id && to === "cancelled" && o.status === "submitted")) throw new Error("Not allowed.");
    if (actor.role === "warehouse" && (to === "confirmed" || to === "cancelled")) throw new Error("A manager confirms or cancels orders.");
    for (const l of all<{ article: string; qty: number }>("select article, qty from order_lines where order_id = ?", orderId)) {
      if (to === "cancelled") run("update stock set reserved = reserved - ? where article = ?", l.qty, l.article);
      if (to === "dispatched") {
        run("update stock set reserved = reserved - ?, on_hand = on_hand - ? where article = ?", l.qty, l.qty, l.article);
        run("insert into stock_log (article, change, reason, user_id) values (?, ?, ?, ?)", l.article, -l.qty, `Order ${orderId}`, actor.id);
      }
    }
    run("update orders set status = ?, confirmed_date = case when ? = '' then confirmed_date else ? end where id = ?", to, date, date, orderId);
    run("insert into order_events (order_id, status, note, user_id) values (?, ?, ?, ?)", orderId, to, note, actor.id);
  });
}

export const orderTotal = (orderId: number) => get<{ t: number }>("select coalesce(sum(qty * unit_price), 0) t from order_lines where order_id = ?", orderId)!.t;
