import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArticleList } from "@/components/sites/biogreen/ArticleList";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getArticlesBySection, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Tin tức",
  description: `Tin tức, kiến thức canh tác và phân bón mới nhất từ {siteData.company.brand}.`,
  path: "/tin-tuc",
});

export default function TinTucPage() {
  const articles = getArticlesBySection("tin-tuc");
  return (
    <>
      <Breadcrumbs items={[{ label: "Tin tức" }]} />
      <ArticleList title="Tin tức" articles={articles} />
    </>
  );
}
