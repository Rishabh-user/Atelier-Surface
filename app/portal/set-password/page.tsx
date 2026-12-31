import { connection } from "next/server";

import { setPassword } from "@/app/portal/actions";
import { field, Label, Shell } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { MIN_PASSWORD } from "@/lib/portal/password";

// The page depends on the one-time token in the address, so it always renders on request.
export const instant = false;

export default async function SetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token = "" } = await searchParams;
  return (
    <Shell title="Set your password">
      <form action={setPassword} className="max-w-[420px] space-y-5">
        <input type="hidden" name="token" value={token} />
        <Label text={`New password (${MIN_PASSWORD}+ characters)`}><input type="password" name="password" required minLength={MIN_PASSWORD} autoComplete="new-password" className={field} /></Label>
        <Label text="Repeat password"><input type="password" name="repeat" required minLength={MIN_PASSWORD} autoComplete="new-password" className={field} /></Label>
        <Button type="submit" size="lg">Save password</Button>
      </form>
    </Shell>
  );
}
