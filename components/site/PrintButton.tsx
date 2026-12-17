"use client";

import { Printer } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PrintButton({ label = "Print this page", className }: { label?: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "print:hidden", className)}>
      <Printer /> {label}
    </button>
  );
}
