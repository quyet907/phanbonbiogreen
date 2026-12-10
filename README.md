# Phân bón Bio Green

Website giới thiệu và bán sản phẩm phân bón của Công ty TNHH TM SX XNK Nông nghiệp Bio Green.

Live: https://biogreen.dpdns.org

## Công nghệ

- Next.js 16 (App Router, static export `output: "export"`), React 19, Tailwind CSS v4, Swiper
- Deploy: Cloudflare Workers static assets (`wrangler.jsonc`), tự build và deploy khi push lên `main`
- SEO: Metadata API, sitemap, robots, JSON-LD. Analytics: Google Analytics 4

## Chạy local

Cần Node 24 (xem `.nvmrc`). Không để project trong `~/Documents` (macOS, Node bị treo khi đọc file).

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # xuất site tĩnh ra ./out
```

## Cấu trúc

- `src/app/` các trang và route (`[slug]` cho danh mục, sản phẩm, bài viết)
- `src/components/sites/biogreen/` header, footer, các section
- `src/data/site.json` nội dung site (sản phẩm, bài viết, liên hệ)
- `src/lib/seo.ts` cấu hình SEO dùng chung
- `public/sites/biogreen/` ảnh và asset

## Đóng góp

Fork repo, sửa trên nhánh riêng rồi mở Pull Request. Site live chỉ đổi khi `main` được merge.

Chi tiết dự án (domain, deploy, SEO, GA4, các lưu ý) nằm trong [`docs/PROJECT-STATUS.md`](docs/PROJECT-STATUS.md).

Dự án khởi tạo từ [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT).
