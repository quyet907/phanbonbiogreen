import type { Metadata } from "next";
import { siteData } from "@/lib/biogreen";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://biogreen.dpdns.org"
).replace(/\/$/, "");
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export const BRAND = "Phân bón Bio Green";
export const DEFAULT_OG_IMAGE =
  "/sites/biogreen/upload/photo/chatgpt-image-131733-28-thg-8-2026-8108.png";
export const DEFAULT_DESCRIPTION = `${siteData.company.brand}: phân bón NPK, phân bón lá, trung vi lượng. ${siteData.company.slogan}. Hotline ${siteData.company.hotline}.`;

export const abs = (path: string) => new URL(path, `${SITE_URL}/`).toString();

export function stripHtml(html = "", max = 160): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title: Metadata["title"];
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const ogTitle =
    typeof title === "string" ? title : (title as { absolute?: string })?.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: BRAND,
      locale: "vi_VN",
      url: path,
      title: ogTitle ?? BRAND,
      description,
      images: [{ url: image ?? DEFAULT_OG_IMAGE }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Next docs: escape "<" so JSON-LD cannot break out of the script tag.
export const jsonLdString = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

// "Ngày đăng: 28/08/2026 04:41 PM" -> "2026-08-28"
export function parseViDate(text = ""): string | undefined {
  const m = text.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}
