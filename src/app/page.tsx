import type { Metadata } from "next";
import { HomePageClient } from "@/components/sites/biogreen/HomePageClient";
import { DEFAULT_DESCRIPTION, pageMeta } from "@/lib/seo";
import { siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: { absolute: `${siteData.company.brand} | ${siteData.company.slogan}` },
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return <HomePageClient />;
}
