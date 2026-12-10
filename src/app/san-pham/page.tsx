import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { ProductGridClient } from "@/components/sites/biogreen/ProductGridClient";
import { getAllProducts, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Sản phẩm",
  description: `Danh mục phân bón NPK, phân bón lá, trung vi lượng của {siteData.company.brand}. Hotline {siteData.company.hotline}.`,
  path: "/san-pham",
});

export default function SanPhamPage() {
  const products = getAllProducts();
  const categories = Object.values(siteData.categories).map((c) => ({
    slug: c.slug,
    title: c.title,
  }));

  return (
    <>
      <Breadcrumbs items={[{ label: "Sản phẩm" }]} />
      <ProductGridClient
        title="Sản phẩm"
        products={products}
        categories={categories}
      />
    </>
  );
}
