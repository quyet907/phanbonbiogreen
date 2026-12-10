"use client";

import { useMemo, useState } from "react";

import { ProductGrid } from "./ProductGrid";
import type { Product } from "@/data/content";

export function ProductSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return products;
    return products.filter((item) => item.title.toLowerCase().includes(value));
  }, [products, query]);

  return (
    <div>
      <div className="mx-auto max-w-[640px] px-4 pt-8">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nhập từ khóa cần tìm..."
          className="h-12 w-full rounded-full border border-brand/20 px-5 text-sm outline-none focus:border-brand"
        />
      </div>
      <ProductGrid products={filtered} query={query.trim() || undefined} />
    </div>
  );
}
