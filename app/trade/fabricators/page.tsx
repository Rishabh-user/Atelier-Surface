import type { Metadata } from "next";

import LandingPage from "@/components/site/LandingPage";
import { getLanding } from "@/lib/cms/data";

export async function generateMetadata(): Promise<Metadata> {
  return (await getLanding("fabricators")).seo;
}

export default async function Page() {
  return <LandingPage page={await getLanding("fabricators")} />;
}
