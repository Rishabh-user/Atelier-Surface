import type { Metadata } from "next";

import LandingPage from "@/components/site/LandingPage";
import { landing } from "@/content/landing";

export const metadata: Metadata = landing.fabricators.seo;

export default function Page() {
  return <LandingPage page={landing.fabricators} />;
}
