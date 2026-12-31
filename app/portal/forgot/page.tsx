import { connection } from "next/server";

import { forgot } from "@/app/portal/actions";
import { field, Label, Shell } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";

// Always rendered on request.
export const instant = false;

export default async function ForgotPage() {
  await connection();
  return (
    <Shell title="Reset your password">
      <form action={forgot} className="max-w-[420px] space-y-5">
        <Label text="Account email"><input type="email" name="email" required autoComplete="username" className={field} /></Label>
        <Button type="submit" size="lg">Send reset link</Button>
      </form>
    </Shell>
  );
}
