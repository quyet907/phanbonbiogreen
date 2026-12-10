import type { MetadataRoute } from "next";
import { getAllDynamicSlugs } from "@/lib/biogreen";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "/",
  "/gioi-thieu",
  "/san-pham",
  "/dich-vu",
  "/tin-tuc",
  "/tuyen-dung",
  "/lien-he",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...getAllDynamicSlugs().map((s) => `/${s}`)];
  return paths.map((p) => ({ url: abs(p) }));
}
