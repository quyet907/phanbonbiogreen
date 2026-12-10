import type { Metadata } from "next";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: `Tin tức | ${siteData.company.fullName}`,
};

export default function TinTucPage() {
  const articles = getArticlesBySection("tin-tuc");
  return (
    <>
      <Breadcrumbs items={[{ label: "Tin tức" }]} />
      <ArticleList title="Tin tức" articles={articles} />
    </>
  );
}
