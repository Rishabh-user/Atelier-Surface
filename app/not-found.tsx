import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] items-center bg-ivory px-[var(--edge)] py-24">
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="eyebrow mb-5 text-forest">404</p>
        <h1 className="font-serif text-[clamp(44px,6vw,92px)] leading-none">This page has moved on.</h1>
        <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.75] text-foreground/85">
          The page you are looking for does not exist. Try the collection instead.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/collection" className={buttonVariants({ size: "lg" })}>Browse the collection</Link>
          <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>Home</Link>
        </div>
      </div>
    </section>
  );
}
