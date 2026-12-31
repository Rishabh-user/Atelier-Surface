"use client";

import { usePathname } from "next/navigation";

/** The public header, footer and basket: the admin and portal have their own layout. */
export default function PublicOnly({ children }: { children: React.ReactNode }) {
  return /^\/(admin|portal)(\/|$)/.test(usePathname()) ? null : children;
}
