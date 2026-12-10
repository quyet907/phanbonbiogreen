import type { Metadata } from "next";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: `Tuyển dụng | ${siteData.company.fullName}`,
};

export default function TuyenDungPage() {
  const articles = getArticlesBySection("tuyen-dung");
  return (
    <>
      <Breadcrumbs items={[{ label: "Tuyển dụng" }]} />
      <ArticleList title="Tuyển dụng" articles={articles} />
    </>
  );
}
