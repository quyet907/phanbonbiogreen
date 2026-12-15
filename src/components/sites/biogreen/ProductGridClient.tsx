"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProductDetail } from "@/types/biogreen";
import { ProductCard } from "./ProductCard";

interface ProductGridClientProps {
  title: string;
  products: ProductDetail[];
  activeCategorySlug?: string;
  categories?: { slug: string; title: string }[];
}

const PER_PAGE = 12;

export function ProductGridClient({
  title,
  products,
  activeCategorySlug,
  categories,
}: ProductGridClientProps) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(products.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = products.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  return (
    <div className="center w-clear pb-14">
      <div className="title-main">
        <h1>{title}</h1>
      </div>

      {categories && categories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <Link
            href="/san-pham"
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${
              !activeCategorySlug
                ? "bg-[#075c9f] text-white border-[#075c9f]"
                : "bg-white text-[#075c9f] border-[#075c9f] hover:bg-sky-50"
            }`}
          >
            Tất cả ({products.length})
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${
                activeCategorySlug === cat.slug
                  ? "bg-[#075c9f] text-white border-[#075c9f]"
                  : "bg-white text-[#075c9f] border-[#075c9f] hover:bg-sky-50"
              }`}
            >
              {cat.title}
            </Link>
          ))}
        </div>
      )}

      <div className="sanpham-wrap">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} variant="showcase" />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2 pb-10 sm:pb-14">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPage(p);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`w-9 h-9 rounded-full text-sm font-bold border transition cursor-pointer ${
                p === currentPage
                  ? "bg-[#075c9f] text-white border-[#075c9f]"
                  : "bg-white text-gray-700 border-gray-300 hover:border-[#075c9f]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
