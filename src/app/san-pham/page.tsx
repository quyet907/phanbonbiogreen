import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { ProductGridClient } from "@/components/sites/biogreen/ProductGridClient";
import { getAllProducts, siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: `Sản phẩm | ${siteData.company.fullName}`,
};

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
