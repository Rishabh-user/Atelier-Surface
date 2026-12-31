import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import DashboardFrame from "@/components/dashboard/DashboardFrame";
import { currentUser } from "@/lib/portal/auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

async function Frame({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/portal/login");
  if (user.role !== "manager" && user.role !== "editor") redirect("/portal");
  return <DashboardFrame user={user}>{children}</DashboardFrame>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="min-h-screen p-10 text-sage">Loading…</p>}>
      <Frame>{children}</Frame>
    </Suspense>
  );
}
