import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { ProductDetailClient } from "@/components/sites/biogreen/ProductDetailClient";
import { ProductGridClient } from "@/components/sites/biogreen/ProductGridClient";
import {
  getAllDynamicSlugs,
  getArticle,
  getArticlesBySection,
  getCategory,
  getCategoryProducts,
  getProduct,
  getStaticPage,
  siteData,
} from "@/lib/biogreen";
import type { ProductDetail } from "@/types/biogreen";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDynamicSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (cat) return { title: `${cat.title} | ${siteData.company.fullName}` };
  const prod = getProduct(slug);
  if (prod) return { title: `${prod.name} | ${siteData.company.fullName}` };
  const art = getArticle(slug);
  if (art) return { title: `${art.title} | ${siteData.company.fullName}` };
  const policy = getStaticPage(slug);
  if (policy) return { title: `${policy.title} | ${siteData.company.fullName}` };
  return { title: siteData.company.fullName };
}

export default async function DynamicSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Category page
  const category = getCategory(slug);
  if (category) {
    const products = getCategoryProducts(slug);
    const categories = Object.values(siteData.categories).map((c) => ({
      slug: c.slug,
      title: c.title,
    }));
    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Sản phẩm", href: "/san-pham" },
            { label: category.title },
          ]}
        />
        <ProductGridClient
          title={category.title}
          products={products}
          activeCategorySlug={category.slug}
          categories={categories}
        />
      </>
    );
  }

  // 2. Product detail page
  const product = getProduct(slug);
  if (product) {
    const related = product.relatedSlugs
      .map((s) => getProduct(s))
      .filter((p): p is ProductDetail => Boolean(p));
    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Sản phẩm", href: "/san-pham" },
            ...(product.categorySlug && product.categorySlug !== "san-pham"
              ? [
                  {
                    label: product.categoryName,
                    href: `/${product.categorySlug}`,
                  },
                ]
              : []),
            { label: product.name },
          ]}
        />
        <ProductDetailClient product={product} related={related} />
      </>
    );
  }

  // 3. Article detail page (Tin tức / Dịch vụ / Tuyển dụng)
  const article = getArticle(slug);
  if (article) {
    const otherArticles = getArticlesBySection(article.section).filter(
      (a) => a.slug !== article.slug
    );
    return (
      <>
        <Breadcrumbs
          items={[
            { label: article.sectionTitle, href: `/${article.section}` },
            { label: article.title },
          ]}
        />
        <div className="center w-clear pb-14">
          <h1 className="text-2xl font-bold text-[#212529] mb-2">
            {article.title}
          </h1>
          {article.date && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Calendar size={15} />
              <span>{article.date}</span>
            </div>
          )}
          <div
            className="content w-clear"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
          {otherArticles.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h2 className="text-lg font-bold text-[#127635] mb-3 uppercase">
                Bài viết khác
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                {otherArticles.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/${other.slug}`}
                      className="text-gray-700 hover:text-[#127635] font-medium"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </>
    );
  }

  // 4. Policy / Static page
  const staticPage = getStaticPage(slug);
  if (staticPage) {
    return (
      <>
        <Breadcrumbs items={[{ label: staticPage.title }]} />
        <div className="center w-clear pb-14">
          <h1 className="text-2xl font-bold text-[#212529] mb-2">
            {staticPage.title}
          </h1>
          {staticPage.date && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Calendar size={15} />
              <span>{staticPage.date}</span>
            </div>
          )}
          <div
            className="content w-clear"
            dangerouslySetInnerHTML={{ __html: staticPage.contentHtml }}
          />
        </div>
      </>
    );
  }

  notFound();
}
