import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Tuyển dụng",
  description: `Thông tin tuyển dụng tại {siteData.company.fullName}. Liên hệ {siteData.company.email}.`,
  path: "/tuyen-dung",
});

export default function TuyenDungPage() {
  const articles = getArticlesBySection("tuyen-dung");
  return (
    <>
      <Breadcrumbs items={[{ label: "Tuyển dụng" }]} />
      <ArticleList title="Tuyển dụng" articles={articles} />
    </>
  );
}
