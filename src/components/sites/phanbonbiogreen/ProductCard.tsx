import Link from "next/link";

import type { Product } from "@/data/content";
import { site } from "@/data/content";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-black/5 bg-white shadow-[0_8px_24px_rgba(16,80,40,0.08)]">
      <Link href={`/${product.slug}`} className="block overflow-hidden bg-[#f4fbf6]">
        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-[240px] w-full object-contain transition duration-300 hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
        <h3 className="line-clamp-2 min-h-12 text-center text-sm font-semibold leading-6 text-neutral-800">
          <Link href={`/${product.slug}`}>{product.title}</Link>
        </h3>
        <p className="mt-2 text-center text-sm font-bold text-brand">{product.price}</p>
        <div className="mt-auto flex gap-2 pt-3">
          <Link
            href={`/${product.slug}`}
            className="flex-1 rounded-full bg-brand py-2 text-center text-xs font-bold uppercase text-white"
          >
            Xem chi tiết
          </Link>
          <a
            href={site.zalo}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-full border border-brand py-2 text-center text-xs font-bold uppercase text-brand"
          >
            Liên hệ
          </a>
        </div>
      </div>
    </article>
  );
}
