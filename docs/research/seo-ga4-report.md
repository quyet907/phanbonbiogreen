# Research: SEO + GA4 for Next 16 static export on Cloudflare Workers

Date: 2026-12-10. Sources: local Next 16.4.6 docs (`node_modules/next/dist/docs/01-app`), Next third-party-libraries guide, Search Console verification guides.

## Findings
- Metadata API (`metadata` / `generateMetadata`) works with `output: "export"`. Child `openGraph` replaces parent's (shallow merge), so set it per page via a helper.
- `sitemap.ts` / `robots.ts` are route handlers: with static export they must be `export const dynamic = "force-static"`.
- JSON-LD: render `<script type="application/ld+json">` in layout/page; escape `<` as `<` (Next docs).
- GA4: `GoogleAnalytics` from `@next/third-parties/google` in root layout, client side, fine for static export (not confirmed by a source, verify with build). `NEXT_PUBLIC_*` is inlined at build time, so the ID must be a Cloudflare build variable.
- Search Console: use a Domain property with a TXT record at the zone root (Cloudflare DNS > Add record). Do not delete the TXT later. Submit `https://<domain>/sitemap.xml`.

## Audit of current site (before)
- Titles `X | <full company name>` ~80 chars, over the ~60 char display limit.
- No meta description, canonical, OG/Twitter, sitemap, robots, structured data, analytics.
- `/tim-kiem` (client search) is indexable.
- Product descriptions in data are mostly empty, so product pages need fallback descriptions.

## Risks (honest)
- Content is copied from http://phanbonbiogreen.com. A duplicate on a free `dpdns.org` domain will not outrank the original and Google may treat it as duplicate. Self-canonical is used here. If the original owner wants the original to rank, point canonical to the original instead.
- Free `*.dpdns.org` has weak trust; expect slow indexing.

## Decisions
- Canonical base URL: `NEXT_PUBLIC_SITE_URL`, default `https://biogreen.dpdns.org`.
- Title template `%s | Phân bón Bio Green`; home uses an absolute title.
- Organization + Product + Article JSON-LD. No Product `offers` (prices are "Liên hệ").
- GA4 only renders when `NEXT_PUBLIC_GA_ID` is set.

## Open questions
- GA4 Measurement ID (`G-XXXXXXXXXX`) and Search Console property need a Google account.
