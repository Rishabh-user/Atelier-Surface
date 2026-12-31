import type { Metadata } from "next";
import { Suspense } from "react";

import AuthFrame from "@/components/dashboard/AuthFrame";
import DashboardFrame from "@/components/dashboard/DashboardFrame";
import { currentUser } from "@/lib/portal/auth";

export const metadata: Metadata = { title: "Trade Portal", robots: { index: false, follow: false } };

async function Frame({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return user ? <DashboardFrame user={user}>{children}</DashboardFrame> : <AuthFrame>{children}</AuthFrame>;
}

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="min-h-screen p-10 text-sage">Loading…</p>}>
      <Frame>{children}</Frame>
    </Suspense>
  );
}
