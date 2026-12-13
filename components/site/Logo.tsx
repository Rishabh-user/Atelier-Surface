import Image from "next/image";

import { cn } from "@/lib/utils";

/** Official Atelier Surfaces logo. "light" is the version for dark backgrounds. */
export default function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Image
      src={tone === "light" ? "/brand/atelier-surfaces-logo-light.png" : "/brand/atelier-surfaces-logo.png"}
      alt="Atelier Surfaces"
      width={900}
      height={436}
      priority
      className={cn("h-12 w-auto", className)}
    />
  );
}
