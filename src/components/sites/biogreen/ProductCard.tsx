import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import type { ProductSummary } from "@/types/biogreen";
import { siteData } from "@/lib/biogreen";

interface ProductCardProps {
  product: ProductSummary;
  variant?: "hot" | "overlay" | "showcase";
}

export function ProductCard({ product, variant = "overlay" }: ProductCardProps) {
  if (variant !== "overlay") {
    return (
      <div className={variant === "showcase" ? "product-item product-showcase" : "product-item"}>
        <div className="product-img">
          <Link href={`/${product.slug}`} className="scale-img">
            <img src={product.thumb} alt={product.name} loading="lazy" />
          </Link>
        </div>
        <div className="product-desc">
          <h3 className="product-name">
            <Link
              href={`/${product.slug}`}
              className="text-split text-split-1"
              title={product.name}
            >
              {product.name}
            </Link>
          </h3>
          <p className="price-box">
            <span className="price-new">{product.priceText || "Liên hệ"}</span>
          </p>
          <div className="btn-producthot">
            <Link href={`/${product.slug}`} className="xem-all">
              Xem chi tiết
              <ChevronRight className="mobile-product-action-icon" size={14} aria-hidden="true" />
            </Link>
            <a
              href={siteData.company.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone className="mobile-product-action-icon" size={13} aria-hidden="true" />
              Liên hệ
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sanpham-item">
      <div className="sanpham-img">
        <Link href={`/${product.slug}`} className="scale-img">
          <img src={product.thumb} alt={product.name} loading="lazy" />
        </Link>
      </div>
      <div className="sanpham-desc">
        <h3 className="product-name">
          <Link
            href={`/${product.slug}`}
            className="text-split text-split-1"
            title={product.name}
          >
            {product.name}
          </Link>
        </h3>
        <div className="price-box">
          <span className="price-new">{product.priceText || "Liên hệ"}</span>
          <Link
            href={`/${product.slug}`}
            className="icon-sanpham"
            aria-label={`Xem ${product.name}`}
          >
            <ChevronRight size={16} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
