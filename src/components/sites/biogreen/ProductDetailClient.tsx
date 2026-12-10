"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { ProductDetail } from "@/types/biogreen";
import { siteData } from "@/lib/biogreen";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: ProductDetail;
  related: ProductDetail[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const [activeTab, setActiveTab] = useState<"info" | "ingredients">("info");

  return (
    <div className="center w-clear pb-14">
      <div className="grid-pro-detail">
        <div className="grid-pro-detail-top">
          <div className="left-pro-detail">
            <img src={product.detailImage || product.thumb} alt={product.name} />
          </div>

          <div className="right-pro-detail">
            <h1 className="title-pro-detail">{product.name}</h1>

            <div className="pro-detail-list-cat">
              <p>
                Danh mục:
                <Link href={`/${product.categorySlug}`}>
                  {product.categoryName}
                </Link>
              </p>
            </div>

            {product.shortDescHtml && (
              <div
                className="desc-pro-detail"
                dangerouslySetInnerHTML={{ __html: product.shortDescHtml }}
              />
            )}

            <div className="tieuchi-sp">
              <div className="tieuchi-sp-item">
                <img
                  src="/sites/biogreen/thumbs/20x20x1/upload/photo/icon-tcsp-4-53960.png.webp"
                  alt="Hàng chính hãng"
                  width={20}
                  height={20}
                />
                <span>Hàng chính hãng</span>
              </div>
              <div className="tieuchi-sp-item">
                <img
                  src="/sites/biogreen/thumbs/20x20x1/upload/photo/icon-tcsp-3-10561.png.webp"
                  alt="Tư vấn kỹ thuật"
                  width={20}
                  height={20}
                />
                <span>Tư vấn kỹ thuật</span>
              </div>
              <div className="tieuchi-sp-item">
                <img
                  src="/sites/biogreen/thumbs/20x20x1/upload/photo/icon-tcsp-2-15052.png.webp"
                  alt="Giao toàn quốc"
                  width={20}
                  height={20}
                />
                <span>Giao toàn quốc</span>
              </div>
            </div>

            <div className="pro-detail-price-box">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-sm text-gray-500 font-medium">Giá:</span>
                <span className="text-2xl font-bold text-[#127635]">
                  {product.priceText || "Liên hệ"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <Link
                  href="/lien-he"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-white bg-[#f4be82] hover:bg-[#e8ae30] transition"
                >
                  <span>Liên hệ tư vấn</span>
                  <Send size={15} />
                </Link>
                <a
                  href={`tel:${siteData.company.hotlineTel}`}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-white bg-[#8cae97] hover:bg-[#127635] transition"
                >
                  <Phone size={15} />
                  <span>Gọi {siteData.company.hotline}</span>
                </a>
              </div>

              <a
                href={siteData.company.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-white bg-[#8da9fa] hover:bg-[#2c89cc] transition w-full"
              >
                <MessageCircle size={15} />
                <span>Zalo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Product Detail Tabs */}
        <div className="tabs-pro-detail">
          <ul className="ul-tabs-pro-detail">
            <li
              className={activeTab === "info" ? "active" : ""}
              onClick={() => setActiveTab("info")}
            >
              Mô tả chi tiết
            </li>
            <li
              className={activeTab === "ingredients" ? "active" : ""}
              onClick={() => setActiveTab("ingredients")}
            >
              Thành phần &amp; lưu ý
            </li>
          </ul>

          <div className="pro-detail-container">
            {activeTab === "info" ? (
              <div className="content">
                {product.descriptionHtml ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: product.descriptionHtml,
                    }}
                  />
                ) : (
                  <p className="text-gray-500">
                    Vui lòng liên hệ hotline{" "}
                    <strong>{siteData.company.hotline}</strong> để được tư vấn
                    chi tiết về sản phẩm <strong>{product.name}</strong>.
                  </p>
                )}
              </div>
            ) : (
              <div className="content">
                {product.ingredientsHtml ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: product.ingredientsHtml,
                    }}
                  />
                ) : (
                  <p className="text-gray-500">
                    Thông tin thành phần và hướng dẫn bảo quản được in đầy đủ
                    trên bao bì sản phẩm hoặc liên hệ kỹ sư nông nghiệp Bio
                    Green để được hỗ trợ.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sản phẩm cùng loại */}
        {related.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-[#212529] border-b border-gray-200 mb-6 pb-2">
              <span className="border-b-2 border-[#127635] pb-2">
                Sản phẩm cùng loại
              </span>
            </h2>
            <div className="sanpham-wrap">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} variant="overlay" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
