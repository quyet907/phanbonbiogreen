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
import { JsonLd } from "@/components/sites/biogreen/JsonLd";
import { abs, pageMeta, parseViDate, stripHtml } from "@/lib/seo";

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
  const path = `/${slug}`;
  const { brand, hotline } = siteData.company;
  const cat = getCategory(slug);
  if (cat)
    return pageMeta({
      title: cat.title,
      description: `${cat.title} chính hãng từ ${brand}. Xem sản phẩm và liên hệ hotline ${hotline}.`,
      path,
    });
  const prod = getProduct(slug);
  if (prod)
    return pageMeta({
      title: prod.name,
      description:
        stripHtml(prod.shortDescHtml) ||
        stripHtml(prod.descriptionHtml) ||
        `${prod.name} thuộc nhóm ${prod.categoryName} của ${brand}. Liên hệ hotline ${hotline} để được tư vấn.`,
      path,
      image: prod.detailImage,
    });
  const art = getArticle(slug);
  if (art)
    return pageMeta({
      title: art.title,
      description:
        art.excerpt || stripHtml(art.contentHtml) || `${art.title} - ${brand}.`,
      path,
      image: art.thumb,
      type: "article",
    });
  const policy = getStaticPage(slug);
  if (policy)
    return pageMeta({
      title: policy.title,
      description: stripHtml(policy.contentHtml) || `${policy.title} - ${brand}.`,
      path,
    });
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
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            image: abs(product.detailImage),
            description:
              stripHtml(product.shortDescHtml) ||
              `${product.name} - ${product.categoryName}`,
            category: product.categoryName,
            brand: { "@type": "Brand", name: siteData.company.brand },
            url: abs(`/${product.slug}`),
          }}
        />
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
          {article.section === "tin-tuc" && (
            <img
              src={article.thumb}
              alt=""
              width={624}
              height={416}
              className="mb-6 w-full max-w-3xl rounded-xl"
            />
          )}
          <div
            className={article.section === "tin-tuc" ? "content w-clear agriculture-article" : "content w-clear"}
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
          {article.section === "tin-tuc" && (
            <section id="lien-he-asanzo" className="article-contact content mt-8 rounded-xl border border-sky-100 bg-sky-50 p-5">
              <h2 className="!mt-0">Thông tin liên hệ ASANZO</h2>
              <p><strong>{siteData.company.fullName}</strong></p>
              <ul>
                <li>Hotline: <a href={`tel:${siteData.company.hotlineTel}`}>{siteData.company.hotline}</a></li>
                <li>Email: <a href={`mailto:${siteData.company.email}`}>{siteData.company.email}</a></li>
                <li>Trụ sở: {siteData.company.address}</li>
                <li>Văn phòng đại diện: {siteData.company.repOffice}</li>
              </ul>
            </section>
          )}
          {otherArticles.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h2 className="text-lg font-bold text-[#075c9f] mb-3 uppercase">
                Bài viết khác
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                {otherArticles.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/${other.slug}`}
                      className="text-gray-700 hover:text-[#075c9f] font-medium"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {article.section !== "tuyen-dung" && (
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              image: abs(article.thumb),
              datePublished: parseViDate(article.date),
              mainEntityOfPage: abs(`/${article.slug}`),
              author: { "@type": "Organization", name: siteData.company.fullName },
              publisher: { "@type": "Organization", name: siteData.company.fullName },
            }}
          />
        )}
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
