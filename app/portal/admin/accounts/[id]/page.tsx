import { notFound } from "next/navigation";

import { issueLink, setException, updateAccount } from "@/app/portal/actions";
import { field, Label, Shell, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser, type User } from "@/lib/portal/auth";
import { articleNames } from "@/lib/portal/catalog";
import { all, get } from "@/lib/portal/db";
import { getPriceItems } from "@/lib/cms/data";
import { roles, tiers, usd } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function AccountPage({ params }: { params: Promise<{ id: string }> }) {
  if (!portalEnabled) return <Unavailable />;
  const me = await requireUser("manager");
  const u = await get<User>("select id, email, name, company, role, tier, status from users where id = ?", Number((await params).id) || 0);
  if (!u) notFound();
  const [priceItems, articleName] = await Promise.all([getPriceItems(), articleNames()]);
  const special = await all<{ article: string; price: number; note: string }>("select article, price, note from price_exceptions where user_id = ?", u.id);
  return (
    <Shell title={u.name} user={me}>
      <p className="mb-6 text-sage">{u.email}</p>
      <form action={updateAccount} className="grid max-w-[860px] gap-5 sm:grid-cols-2">
        <input type="hidden" name="id" value={u.id} />
        <Label text="Name"><input name="name" required defaultValue={u.name} className={field} /></Label>
        <Label text="Company"><input name="company" defaultValue={u.company} className={field} /></Label>
        <Label text="Role">
          <select name="role" defaultValue={u.role} className={field}>{Object.entries(roles).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        </Label>
        <Label text="Price tier">
          <select name="tier" defaultValue={u.tier} className={field}>{Object.entries(tiers).map(([k, v]) => <option key={k} value={k}>{v.label}: {v.rule}</option>)}</select>
        </Label>
        <Label text="Status (set Active to approve)">
          <select name="status" defaultValue={u.status} className={field}>
            <option value="pending">Waiting for approval</option>
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </Label>
        <div className="self-end"><Button type="submit" size="lg">Save account</Button></div>
      </form>
      {u.status === "active" && (
        <form action={issueLink} className="mt-5">
          <input type="hidden" name="id" value={u.id} />
          <Button type="submit" variant="outline">Send a password reset link</Button>
        </form>
      )}

      <h2 className="mb-4 mt-12 font-serif text-[32px]">Pricing exceptions</h2>
      <p className="mb-5 text-[14px] text-sage">A fixed price for this account that replaces the tier price on one article.</p>
      {special.length > 0 && (
        <Table head={["Design / finish", "Price", "Note", ""]}>
          {special.map((s) => (
            <tr key={s.article}>
              <td>{articleName(s.article)}</td>
              <td>{usd(s.price)}</td>
              <td>{s.note}</td>
              <td>
                <form action={setException}>
                  <input type="hidden" name="id" value={u.id} />
                  <input type="hidden" name="article" value={s.article} />
                  <button name="remove" value="1" className="text-link text-ink">Remove</button>
                </form>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <form action={setException} className="mt-6 grid max-w-[860px] gap-5 sm:grid-cols-2">
        <input type="hidden" name="id" value={u.id} />
        <Label text="Design / finish">
          <select name="article" className={field}>{priceItems.map((p) => <option key={p.article} value={p.article}>{articleName(p.article)}</option>)}</select>
        </Label>
        <Label text="Price per slab (USD)"><input name="price" type="number" step="0.01" min="1" required className={field} /></Label>
        <Label text="Reason"><input name="note" className={field} /></Label>
        <div className="self-end"><Button type="submit">Add exception</Button></div>
      </form>
    </Shell>
  );
}
