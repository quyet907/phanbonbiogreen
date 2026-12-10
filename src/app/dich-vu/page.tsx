import type { Metadata } from "next";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: `Dịch vụ | ${siteData.company.fullName}`,
};

export default function DichVuPage() {
  const articles = getArticlesBySection("dich-vu");
  return (
    <>
      <Breadcrumbs items={[{ label: "Dịch vụ" }]} />
      <ArticleList title="Dịch vụ" articles={articles} />
    </>
  );
}
