import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Sign in, forgot password and set password: picture on one side, the form on the other. */
export default function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-off-white lg:grid-cols-[1.1fr_1fr]">
      <div className="relative hidden bg-forest-deep lg:block">
        <Image src="/hero/golden-marble-kitchen.jpg" alt="" fill priority sizes="55vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/20" />
        <div className="relative flex h-full flex-col justify-between p-12 text-off-white">
          <Link href="/">
            <Image src="/brand/atelier-surfaces-logo-light.png" alt="Atelier Surfaces" width={150} height={75} className="h-16 w-auto" />
          </Link>
          <div>
            <p className="max-w-[16ch] font-serif text-[52px] leading-[1.05]">Your trade account and back office.</p>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-off-white/75">Orders, stock and account pricing for approved trade partners and the Atelier Surfaces team.</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="lg:invisible">
            <Image src="/brand/atelier-surfaces-logo.png" alt="Atelier Surfaces" width={100} height={50} className="h-11 w-auto" />
          </Link>
          <Link href="/" className="flex items-center gap-2 text-[13px] text-sage hover:text-ink">
            <ArrowLeft className="size-4" /> Back to website
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10 [&_button[type=submit]]:w-full">{children}</div>
      </div>
    </div>
  );
}
