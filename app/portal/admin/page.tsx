import Link from "next/link";

import { createAccount } from "@/app/portal/actions";
import { field, Label, Shell, Table, Unavailable } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { portalEnabled, requireUser, type User } from "@/lib/portal/auth";
import { all } from "@/lib/portal/db";
import { roles, tiers } from "@/lib/portal/tiers";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function AccountsPage() {
  if (!portalEnabled) return <Unavailable />;
  const me = await requireUser("manager");
  const users = await all<User>("select id, email, name, company, role, tier, status from users order by status = 'pending' desc, name");
  return (
    <Shell title="Accounts" user={me}>
      <Table head={["Name", "Company", "Email", "Role", "Price tier", "Status"]}>
        {users.map((u) => (
          <tr key={u.id}>
            <td><Link href={`/portal/admin/accounts/${u.id}`} className="text-link text-ink">{u.name}</Link></td>
            <td>{u.company}</td>
            <td>{u.email}</td>
            <td>{roles[u.role]}</td>
            <td>{u.role === "customer" ? tiers[u.tier].label : "n/a"}</td>
            <td className={u.status === "pending" ? "font-medium text-forest" : "capitalize"}>{u.status === "pending" ? "Waiting for approval" : u.status}</td>
          </tr>
        ))}
      </Table>
      <h2 className="mb-5 mt-12 font-serif text-[32px]">New account</h2>
      <form action={createAccount} className="grid max-w-[860px] gap-5 sm:grid-cols-2">
        <Label text="Name"><input name="name" required className={field} /></Label>
        <Label text="Company"><input name="company" className={field} /></Label>
        <Label text="Email"><input type="email" name="email" required className={field} /></Label>
        <Label text="Role">
          <select name="role" className={field}>{Object.entries(roles).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        </Label>
        <Label text="Price tier">
          <select name="tier" className={field}>{Object.entries(tiers).map(([k, v]) => <option key={k} value={k}>{v.label}: {v.rule}</option>)}</select>
        </Label>
        <div className="self-end"><Button type="submit" size="lg">Create and send password link</Button></div>
      </form>
    </Shell>
  );
}
