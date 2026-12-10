import { ProductCard } from "./ProductCard";
import type { Product } from "@/data/content";

export function ProductGrid({
  products,
  query,
}: {
  products: Product[];
  query?: string;
}) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-10">
      {query ? (
        <p className="mb-6 text-sm text-neutral-600">
          Kết quả cho “{query}”: {products.length} sản phẩm
        </p>
      ) : null}
      {products.length === 0 ? (
        <p>Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
