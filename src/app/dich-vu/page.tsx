import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Dịch vụ",
  description: `Dịch vụ và giải pháp nông nghiệp từ {siteData.company.brand}. Liên hệ hotline {siteData.company.hotline}.`,
  path: "/dich-vu",
});

export default function DichVuPage() {
  const articles = getArticlesBySection("dich-vu");
  return (
    <>
      <Breadcrumbs items={[{ label: "Dịch vụ" }]} />
      <ArticleList title="Dịch vụ" articles={articles} />
    </>
  );
}
