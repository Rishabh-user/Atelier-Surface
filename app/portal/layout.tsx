import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Trade Portal", robots: { index: false, follow: false } };

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<p className="px-[var(--edge)] py-24 text-sage">Loading…</p>}>{children}</Suspense>;
}
