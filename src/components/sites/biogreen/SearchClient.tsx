"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchCatalog } from "@/lib/biogreen";
import { ProductCard } from "./ProductCard";

export function SearchClient() {
  const params = useSearchParams();
  const keyword = params.get("keyword") ?? "";
  const { products, articles } = searchCatalog(keyword);

  return (
    <div className="center w-clear pb-14">
      <div className="title-main">
        <h1>
          Tìm kiếm{keyword ? `: "${keyword}"` : ""}
        </h1>
      </div>

      {!keyword.trim() ? (
        <p className="text-center text-gray-500">
          Nhập từ khóa vào thanh tìm kiếm trên menu để tìm sản phẩm hoặc bài viết.
        </p>
      ) : products.length === 0 && articles.length === 0 ? (
        <p className="text-center text-gray-500">
          Không tìm thấy kết quả nào cho &ldquo;{keyword}&rdquo;.
        </p>
      ) : (
        <>
          {products.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-bold text-[#127635] mb-5 uppercase">
                Sản phẩm ({products.length})
              </h2>
              <div className="sanpham-wrap">
                {products.map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    variant="overlay"
                  />
                ))}
              </div>
            </div>
          )}

          {articles.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-[#127635] mb-5 uppercase">
                Bài viết ({articles.length})
              </h2>
              <div className="wrap-news-grid">
                {articles.map((article) => (
                  <article key={article.slug} className="news-card">
                    <div className="news-img">
                      <Link href={`/${article.slug}`} className="scale-img">
                        <img src={article.thumb} alt={article.title} />
                      </Link>
                    </div>
                    <div className="news-content">
                      <h3 className="news-name">
                        <Link href={`/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="news-desc text-split text-split-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
