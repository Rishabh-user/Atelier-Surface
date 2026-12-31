import Link from "next/link";
import { redirect } from "next/navigation";

import { login } from "@/app/portal/actions";
import { field, Label, Shell } from "@/app/portal/ui";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/portal/auth";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function LoginPage() {
  if (await currentUser()) redirect("/portal");
  return (
    <Shell title="Sign in">
      <form action={login} className="max-w-[420px] space-y-5">
        <Label text="Email"><input type="email" name="email" required autoComplete="username" className={field} /></Label>
        <Label text="Password"><input type="password" name="password" required autoComplete="current-password" className={field} /></Label>
        <Button type="submit" size="lg">Sign in</Button>
        <p className="flex flex-wrap gap-6 text-[14px]">
          <Link href="/portal/forgot" className="text-link text-ink">Forgot password</Link>
          <Link href="/trade/apply" className="text-link text-ink">Apply for a trade account</Link>
        </p>
      </form>
    </Shell>
  );
}
