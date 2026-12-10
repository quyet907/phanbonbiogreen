import rawData from "@/data/biogreen-data.json";
import type {
  ArticleDetail,
  BioGreenSiteData,
  CategoryInfo,
  ProductDetail,
  StaticPageData,
} from "@/types/biogreen";

export const siteData = rawData as unknown as BioGreenSiteData;

export const POLICY_SLUGS = [
  "chinh-sach-doi-tra-san-pham",
  "chinh-sach-van-chuyen",
  "chinh-sach-thanh-toan",
  "chinh-sach-bao-mat",
] as const;

export function getCategory(slug: string): CategoryInfo | undefined {
  return siteData.categories[slug];
}

export function getCategoryProducts(slug: string): ProductDetail[] {
  const cat = getCategory(slug);
  if (!cat) return [];
  return cat.productSlugs
    .map((s) => siteData.products[s])
    .filter((p): p is ProductDetail => Boolean(p));
}

export function getAllProducts(): ProductDetail[] {
  const seen = new Set<string>();
  const ordered: ProductDetail[] = [];
  for (const slug of siteData.allProductOrder) {
    const prod = siteData.products[slug];
    if (prod && !seen.has(slug)) {
      seen.add(slug);
      ordered.push(prod);
    }
  }
  for (const prod of Object.values(siteData.products)) {
    if (!seen.has(prod.slug)) {
      seen.add(prod.slug);
      ordered.push(prod);
    }
  }
  return ordered;
}

export function getProduct(slug: string): ProductDetail | undefined {
  return siteData.products[slug];
}

export function getArticlesBySection(
  section: "dich-vu" | "tuyen-dung" | "tin-tuc"
): ArticleDetail[] {
  const slugs = siteData.articlesBySection[section] ?? [];
  return slugs
    .map((s) => siteData.articles[s])
    .filter((a): a is ArticleDetail => Boolean(a));
}

export function getArticle(slug: string): ArticleDetail | undefined {
  return siteData.articles[slug];
}

export function getStaticPage(slug: string): StaticPageData | undefined {
  return siteData.staticPages[slug];
}

export function getAllDynamicSlugs(): string[] {
  const slugs = new Set<string>();
  for (const k of Object.keys(siteData.categories)) slugs.add(k);
  for (const k of Object.keys(siteData.products)) slugs.add(k);
  for (const k of Object.keys(siteData.articles)) slugs.add(k);
  for (const k of POLICY_SLUGS) {
    if (siteData.staticPages[k]) slugs.add(k);
  }
  return [...slugs];
}

export function searchCatalog(query: string): {
  products: ProductDetail[];
  articles: ArticleDetail[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { products: [], articles: [] };
  }
  const products = getAllProducts().filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.shortDescHtml.toLowerCase().includes(q)
  );
  const articles = Object.values(siteData.articles).filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q)
  );
  return { products, articles };
}
