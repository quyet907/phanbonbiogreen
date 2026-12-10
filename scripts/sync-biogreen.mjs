import fs from "node:fs";
import path from "node:path";

const ORIGIN = "http://phanbonbiogreen.com";
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_ASSETS_DIR = path.join(ROOT, "public", "sites", "biogreen");
const DATA_OUT = path.join(ROOT, "src", "data", "biogreen-data.json");
const ASSET_MAP_OUT = path.join(ROOT, "docs", "research", "biogreen", "asset-map.json");

const assetMap = new Map();

function decodeHtml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html = "") {
  return decodeHtml(html.replace(/<[^>]+>/g, " "));
}

async function fetchText(relPath) {
  const url = relPath.startsWith("http")
    ? relPath
    : `${ORIGIN}/${relPath.replace(/^\/+/, "")}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return await res.text();
}

function sanitizeAssetRelPath(rawUrl) {
  let clean = rawUrl.trim().replace(/^['"]|['"]$/g, "");
  if (clean.startsWith("data:") || clean.startsWith("http://") || clean.startsWith("https://")) {
    if (clean.startsWith(ORIGIN)) {
      clean = clean.slice(ORIGIN.length);
    } else {
      return null;
    }
  }
  clean = clean.replace(/^\.\//, "").replace(/^\.\.\//, "assets/").replace(/^\/+/, "");
  const qIdx = clean.indexOf("?");
  if (qIdx !== -1) clean = clean.slice(0, qIdx);
  if (!clean) return null;
  return clean;
}

async function registerAndDownloadAsset(rawUrl) {
  const rel = sanitizeAssetRelPath(rawUrl);
  if (!rel) return rawUrl;
  if (assetMap.has(rel)) return assetMap.get(rel);

  const localPublicPath = `/sites/biogreen/${rel}`;
  const dest = path.join(PUBLIC_ASSETS_DIR, rel);
  assetMap.set(rel, localPublicPath);

  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    return localPublicPath;
  }

  const remoteUrl = `${ORIGIN}/${rel}`;
  try {
    const res = await fetch(remoteUrl, { headers: { "User-Agent": UA } });
    if (!res.ok) {
      console.warn(`[WARN] Asset ${res.status}: ${remoteUrl}`);
      return localPublicPath;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0) {
      console.warn(`[WARN] Empty asset: ${remoteUrl}`);
      return localPublicPath;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);
  } catch (err) {
    console.warn(`[WARN] Failed asset ${remoteUrl}: ${err.message}`);
  }
  return localPublicPath;
}

async function rewriteHtmlAssets(html = "") {
  if (!html) return "";
  const matches = [
    ...html.matchAll(/(?:src|href)=["']([^"']+(?:\.(?:png|jpe?g|webp|gif|svg|ico)))["']/gi),
  ];
  let out = html;
  for (const m of matches) {
    const raw = m[1];
    if (raw.startsWith("http") && !raw.startsWith(ORIGIN)) continue;
    const local = await registerAndDownloadAsset(raw);
    out = out.split(raw).join(local);
  }
  out = out.replace(/http:\/\/phanbonbiogreen\.com\//g, "/");
  return out.trim();
}

function extractBetween(html, startMarker, endMarker) {
  const s = html.indexOf(startMarker);
  if (s === -1) return "";
  const e = endMarker ? html.indexOf(endMarker, s) : html.length;
  return html.slice(s, e === -1 ? html.length : e);
}

function parsePaginationUrls(html, baseSlug) {
  const pages = new Set([baseSlug]);
  const regex = new RegExp(`href=["'](?:https?://phanbonbiogreen\\.com/)?(${baseSlug}\\?p=\\d+)["']`, "g");
  for (const m of html.matchAll(regex)) {
    pages.add(m[1]);
  }
  return [...pages];
}

function parseSanphamCards(html) {
  const items = [];
  const blocks = html.split('<div class="sanpham-item">').slice(1);
  for (const block of blocks) {
    const hrefMatch = block.match(/<h3 class="product-name">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const imgMatch = block.match(/<div class="sanpham-img">[\s\S]*?<img[^>]*src="([^"]+)"/);
    const priceMatch = block.match(/<span class="price-new">([\s\S]*?)<\/span>/);
    if (hrefMatch) {
      items.push({
        slug: hrefMatch[1].replace(/^\/+/, ""),
        name: stripTags(hrefMatch[2]),
        thumb: imgMatch ? imgMatch[1] : "",
        priceText: priceMatch ? stripTags(priceMatch[1]) : "Liên hệ",
      });
    }
  }
  return items;
}

function parseProductHotCards(html) {
  const items = [];
  const blocks = html.split('<div class="product-item">').slice(1);
  for (const block of blocks) {
    const hrefMatch = block.match(/<h3 class="product-name">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const imgMatch = block.match(/<div class="product-img">[\s\S]*?<img[^>]*src="([^"]+)"/);
    const priceMatch = block.match(/<span class="price-new">([\s\S]*?)<\/span>/);
    if (hrefMatch) {
      items.push({
        slug: hrefMatch[1].replace(/^\/+/, ""),
        name: stripTags(hrefMatch[2]),
        thumb: imgMatch ? imgMatch[1] : "",
        priceText: priceMatch ? stripTags(priceMatch[1]) : "Liên hệ",
      });
    }
  }
  return items;
}

function parseNewsCards(html) {
  const items = [];
  const blocks = html.split('<div class="news">').slice(1);
  for (const block of blocks) {
    const hrefMatch = block.match(/<h3 class="news-name[^"]*">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const imgMatch = block.match(/<div class="news-img">[\s\S]*?<img[^>]*src="([^"]+)"/);
    const timeMatch = block.match(/<p class="news-time">([\s\S]*?)<\/p>/);
    const descMatch = block.match(/<div class="news-desc[^"]*">([\s\S]*?)<\/div>/);
    let date = "";
    if (timeMatch) {
      const spans = [...timeMatch[1].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/g)].map((m) => stripTags(m[1]));
      date = spans[1] || spans[0] || "";
    }
    if (hrefMatch) {
      items.push({
        slug: hrefMatch[1].replace(/^\/+/, ""),
        title: stripTags(hrefMatch[2]),
        thumb: imgMatch ? imgMatch[1] : "",
        date,
        excerpt: descMatch ? stripTags(descMatch[1]) : "",
      });
    }
  }
  return items;
}

async function main() {
  console.log("1. Fetching homepage & CSS...");
  const homeHtml = await fetchText("/");
  const sourceCss = fs.readFileSync(
    path.join(ROOT, "docs", "research", "biogreen", "source-style.css"),
    "utf8"
  );

  // Download CSS url(...) assets (excluding fonts that may be unused, or try downloading all img/images/svg)
  const cssUrls = [...sourceCss.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)].map((m) => m[2]);
  for (const u of cssUrls) {
    if (u.startsWith("fonts/")) continue; // Roboto fonts optional; Inter/Montserrat/Poppins loaded from Google Fonts
    const normalized = u.startsWith("../") ? `assets/${u.slice(3)}` : u.startsWith("./") ? u.slice(2) : u;
    await registerAndDownloadAsset(normalized);
  }

  // Register core UI icons & assets explicitly
  const staticAssets = [
    "upload/photo/chatgpt-image-131733-28-thg-8-2026-8108.png",
    "thumbs/114x117x1/upload/photo/logo-biogreen-photoroom-2495.png.webp",
    "thumbs/631x104x1/upload/news/logo-footer-5088.png.webp",
    "thumbs/1920x790x1/upload/photo/chatgpt-image-161935-24-thg-8-2026-5455.png.webp",
    "thumbs/793x705x1/upload/news/chatgpt-image-132632-28-thg-8-2026-6085.png.webp",
    "assets/img/vitri.svg",
    "assets/img/email.svg",
    "assets/img/phone.svg",
    "assets/img/Vietnam.png",
    "assets/img/menu-language.svg",
    "assets/img/icon-search.svg",
    "assets/img/icon-arrow.svg",
    "assets/img/arrow-all.svg",
    "assets/img/sao.svg",
    "assets/img/icon-gui.svg",
    "assets/img/design-gioithieu.png",
    "assets/img/logo-visaochon.png",
    "assets/img/logo-dk.png",
    "assets/img/Rectangle.png",
    "assets/img/bg-menu.png",
    "assets/img/background-sp.png",
    "assets/img/background-cn.png",
    "assets/img/background-dk.png",
    "assets/img/background-ft.png",
    "assets/img/icon-c1.png",
    "assets/img/icon-c2.png",
    "assets/img/icon-c4.png",
    "assets/images/zl.png",
    "thumbs/46x46x1/upload/photo/mxh-fb-2485.png",
    "thumbs/46x46x1/upload/photo/mxh-tt-4683.png",
    "thumbs/46x46x1/upload/photo/mxh-ytb-5582.png",
    "thumbs/46x46x1/upload/photo/mxh-ig-8562.png",
    "thumbs/20x20x1/upload/photo/icon-tcsp-4-53960.png.webp",
    "thumbs/20x20x1/upload/photo/icon-tcsp-3-10561.png.webp",
    "thumbs/20x20x1/upload/photo/icon-tcsp-2-15052.png.webp",
  ];
  for (const a of staticAssets) {
    await registerAndDownloadAsset(a);
  }

  // Parse homepage sections
  const productHotSec = extractBetween(homeHtml, '<div id="producthot">', '<div id="sanpham">');
  const hotProductsRaw = parseProductHotCards(productHotSec);

  const sanphamSec = extractBetween(homeHtml, '<div id="sanpham">', '<div id="gioithieu">');
  const categoryDefs = [
    { slug: "phan-npk", title: "Phân NPK" },
    { slug: "phanhuu-co", title: "Phân Hữu Cơ" },
    { slug: "phan-vi-luong", title: "Phân Trung Vi Lượng" },
    { slug: "phan-sinh-hoc", title: "Phân Sinh học" },
  ];

  // Parse homepage category blocks
  const categoryHomeBlocks = sanphamSec.split('<div class="product center">').slice(1);
  const homeCategorySlugs = {};
  categoryHomeBlocks.forEach((blk, idx) => {
    const def = categoryDefs[idx];
    if (!def) return;
    homeCategorySlugs[def.slug] = parseSanphamCards(blk);
  });

  // Parse gioithieu on home
  const gioithieuSec = extractBetween(homeHtml, '<div id="gioithieu">', '<div id="visaochon">');
  const gioithieuDescMatch = gioithieuSec.match(/<div class="gioithieu-desc">([\s\S]*?)<\/div>\s*<\/div>\s*<div class="tieuchi">/);
  const tieuchiItems = [];
  for (const m of gioithieuSec.matchAll(/<div class="tieuchi-item">[\s\S]*?<img[^>]*src="([^"]+)"[\s\S]*?<p class="tieuchi-name">([\s\S]*?)<\/p>/g)) {
    tieuchiItems.push({
      icon: await registerAndDownloadAsset(m[1]),
      title: stripTags(m[2]),
    });
  }

  // Parse visaochon on home
  const visaochonSec = extractBetween(homeHtml, '<div id="visaochon">', '<div id="khachhang">');
  const visaoLeft = [...visaochonSec.matchAll(/<div class="visaochon-content-text">\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => ({
    title: stripTags(m[1]),
    desc: stripTags(m[2]),
  }));
  const visaoIcons = [];
  for (const m of visaochonSec.matchAll(/<img class="visao-icon"[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/g)) {
    visaoIcons.push({
      icon: await registerAndDownloadAsset(m[1]),
      alt: decodeHtml(m[2]),
    });
  }

  // Parse khachhang on home
  const khachhangSec = extractBetween(homeHtml, '<div id="khachhang">', '<div id="tintuc">');
  const testimonials = [];
  for (const blk of khachhangSec.split('<div class="khachhang-item">').slice(1)) {
    const descM = blk.match(/<div class="khachhang-desc">([\s\S]*?)<\/div>/);
    const imgM = blk.match(/<div class="khachhang-box-name">[\s\S]*?<img[^>]*src="([^"]+)"/);
    const nameM = blk.match(/<div class="khachhang-name">[\s\S]*?<h3>([\s\S]*?)<\/h3>\s*<span>([\s\S]*?)<\/span>/);
    if (descM && nameM) {
      testimonials.push({
        quote: stripTags(descM[1]),
        avatar: imgM ? await registerAndDownloadAsset(imgM[1]) : "",
        name: stripTags(nameM[1]),
        location: stripTags(nameM[2]),
      });
    }
  }

  // Parse tintuc on home
  const tintucSec = extractBetween(homeHtml, '<div id="tintuc">', '<div id="dkbaogia">');
  const homeNews = [];
  for (const blk of tintucSec.split('<div class="tintuc-item">').slice(1)) {
    const hrefM = blk.match(/<h3 class="tintuc-name">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const imgM = blk.match(/<div class="tintuc-img">[\s\S]*?<img[^>]*src="([^"]+)"/);
    const descM = blk.match(/<p class="tintuc-desc[^"]*">([\s\S]*?)<\/p>/);
    if (hrefM) {
      homeNews.push({
        slug: hrefM[1].replace(/^\/+/, ""),
        title: stripTags(hrefM[2]),
        thumb: imgM ? await registerAndDownloadAsset(imgM[1]) : "",
        excerpt: descM ? stripTags(descM[1]) : "",
      });
    }
  }

  console.log("2. Fetching all categories (with pagination) & /san-pham...");
  const categoriesData = {};
  const allProductsMap = new Map();

  for (const cat of categoryDefs) {
    const firstHtml = await fetchText(`/${cat.slug}`);
    const pageUrls = parsePaginationUrls(firstHtml, cat.slug);
    const items = [];
    for (const pUrl of pageUrls) {
      const pHtml = pUrl === cat.slug ? firstHtml : await fetchText(`/${pUrl}`);
      const parsed = parseSanphamCards(pHtml);
      for (const it of parsed) {
        if (!items.some((x) => x.slug === it.slug)) items.push(it);
      }
    }
    categoriesData[cat.slug] = {
      slug: cat.slug,
      title: cat.title,
      productSlugs: items.map((x) => x.slug),
    };
    for (const it of items) {
      allProductsMap.set(it.slug, {
        ...it,
        categorySlug: cat.slug,
        categoryName: cat.title,
      });
    }
  }

  // Also check /san-pham pages just in case any product isn't in the 4 categories
  const spFirst = await fetchText("/san-pham");
  const spPages = parsePaginationUrls(spFirst, "san-pham");
  const allProductOrder = [];
  for (const pUrl of spPages) {
    const pHtml = pUrl === "san-pham" ? spFirst : await fetchText(`/${pUrl}`);
    for (const it of parseSanphamCards(pHtml)) {
      allProductOrder.push(it.slug);
      if (!allProductsMap.has(it.slug)) {
        allProductsMap.set(it.slug, {
          ...it,
          categorySlug: "san-pham",
          categoryName: "Sản phẩm",
        });
      }
    }
  }

  // Also ensure hot products are in map
  for (const it of hotProductsRaw) {
    if (!allProductsMap.has(it.slug)) {
      allProductsMap.set(it.slug, {
        ...it,
        categorySlug: "san-pham",
        categoryName: "Sản phẩm",
      });
    }
  }

  console.log(`3. Fetching ${allProductsMap.size} product detail pages...`);
  const productSlugs = [...allProductsMap.keys()];
  const products = {};
  const BATCH = 6;
  for (let i = 0; i < productSlugs.length; i += BATCH) {
    const chunk = productSlugs.slice(i, i + BATCH);
    await Promise.all(
      chunk.map(async (slug) => {
        const base = allProductsMap.get(slug);
        try {
          const html = await fetchText(`/${slug}`);
          const detailBlock = extractBetween(html, '<div class="grid-pro-detail', '<div id="footer">');
          const titleM = detailBlock.match(/<h1 class="title-pro-detail">([\s\S]*?)<\/h1>/);
          const catM = detailBlock.match(/<div class="pro-detail-list-cat">[\s\S]*?<a href="([^"]+)">([\s\S]*?)<\/a>/);
          const mainImgM = detailBlock.match(/<a id="Zoom-1"[^>]*href="([^"]+)"[\s\S]*?<img[^>]*src="([^"]+)"/);
          const descShortM = detailBlock.match(/<div class="desc-pro-detail">([\s\S]*?)<\/div>/);
          const infoTabM = detailBlock.match(/<div class="content-tabs-pro-detail info-pro-detail[^>]*>([\s\S]*?)<\/div>\s*<!-- Thành phần -->/);
          const tpTabM = detailBlock.match(/<div class="content-tabs-pro-detail thanhphan-pro-detail[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<a class="pro-detail-btn-container/);
          const relatedBlock = extractBetween(detailBlock, 'Sản phẩm cùng loại', "");
          const relatedSlugs = parseSanphamCards(relatedBlock).map((r) => r.slug);

          const thumbLocal = await registerAndDownloadAsset(base.thumb);
          const detailImgRaw = mainImgM ? mainImgM[2] || mainImgM[1] : base.thumb;
          const detailLocal = await registerAndDownloadAsset(detailImgRaw);

          products[slug] = {
            slug,
            name: titleM ? stripTags(titleM[1]) : base.name,
            categorySlug: catM ? catM[1].replace(/^\/+/, "") : base.categorySlug,
            categoryName: catM ? stripTags(catM[2]) : base.categoryName,
            priceText: base.priceText || "Liên hệ",
            thumb: thumbLocal,
            detailImage: detailLocal,
            shortDescHtml: descShortM ? await rewriteHtmlAssets(descShortM[1]) : "",
            descriptionHtml: infoTabM ? await rewriteHtmlAssets(infoTabM[1]) : "",
            ingredientsHtml: tpTabM ? await rewriteHtmlAssets(tpTabM[1]) : "",
            relatedSlugs,
          };
        } catch (err) {
          console.warn(`[WARN] Product ${slug}: ${err.message}`);
          products[slug] = {
            ...base,
            thumb: await registerAndDownloadAsset(base.thumb),
            detailImage: await registerAndDownloadAsset(base.thumb),
            shortDescHtml: "",
            descriptionHtml: "",
            ingredientsHtml: "",
            relatedSlugs: [],
          };
        }
      })
    );
  }

  console.log("4. Fetching articles (dich-vu, tuyen-dung, tin-tuc) & static pages...");
  const articleSections = [
    { route: "dich-vu", title: "Dịch vụ" },
    { route: "tuyen-dung", title: "Tuyển dụng" },
    { route: "tin-tuc", title: "Tin tức" },
  ];
  const articlesBySection = {};
  const articles = {};

  for (const sec of articleSections) {
    const firstHtml = await fetchText(`/${sec.route}`);
    const pageUrls = parsePaginationUrls(firstHtml, sec.route);
    const list = [];
    for (const pUrl of pageUrls) {
      const pHtml = pUrl === sec.route ? firstHtml : await fetchText(`/${pUrl}`);
      for (const card of parseNewsCards(pHtml)) {
        if (!list.some((x) => x.slug === card.slug)) list.push(card);
      }
    }
    articlesBySection[sec.route] = list.map((x) => x.slug);

    for (const card of list) {
      try {
        const detailHtml = await fetchText(`/${card.slug}`);
        const ctn = extractBetween(detailHtml, '<div id="container"', '<div id="footer">');
        const h1M = ctn.match(/<div class="title-detail"><h1>([\s\S]*?)<\/h1><\/div>/);
        const timeM = ctn.match(/<div class="time-detail">[\s\S]*?<span>([\s\S]*?)<\/span>/);
        const bodyM = ctn.match(/<div class="content w-clear" id="toc-content">([\s\S]*?)<\/div>\s*(?:<div class="share|<div class="othernews|<\/div>\s*$)/);
        let bodyRaw = bodyM ? bodyM[1] : "";
        if (!bodyRaw) {
          const sIdx = ctn.indexOf('id="toc-content">');
          const eIdx = ctn.indexOf('<div class="share');
          if (sIdx !== -1) {
            bodyRaw = ctn.slice(sIdx + 'id="toc-content">'.length, eIdx !== -1 ? eIdx : ctn.length);
          }
        }
        articles[card.slug] = {
          slug: card.slug,
          section: sec.route,
          sectionTitle: sec.title,
          title: h1M ? stripTags(h1M[1]) : card.title,
          date: timeM ? stripTags(timeM[1]) : card.date,
          thumb: await registerAndDownloadAsset(card.thumb),
          excerpt: card.excerpt,
          contentHtml: await rewriteHtmlAssets(bodyRaw),
        };
      } catch (err) {
        console.warn(`[WARN] Article ${card.slug}: ${err.message}`);
      }
    }
  }

  // Static pages: gioi-thieu, 4 policies, and lien-he
  const staticPages = {};
  for (const slug of [
    "gioi-thieu",
    "chinh-sach-doi-tra-san-pham",
    "chinh-sach-van-chuyen",
    "chinh-sach-thanh-toan",
    "chinh-sach-bao-mat",
  ]) {
    const html = await fetchText(`/${slug}`);
    const ctn = extractBetween(html, '<div id="container"', '<div id="footer">');
    const h1M = ctn.match(/<div class="title-main">\s*<span>([\s\S]*?)<\/span>/) || ctn.match(/<div class="title-detail"><h1>([\s\S]*?)<\/h1><\/div>/);
    const timeM = ctn.match(/<div class="time-detail">[\s\S]*?<span>([\s\S]*?)<\/span>/);
    const startIdx = ctn.indexOf('id="toc-content">');
    const endIdx = ctn.indexOf('<div class="share');
    let bodyRaw = "";
    if (startIdx !== -1) {
      bodyRaw = ctn.slice(startIdx + 'id="toc-content">'.length, endIdx !== -1 ? endIdx : ctn.length);
      // Trim trailing closing div if share wasn't matched
      bodyRaw = bodyRaw.replace(/<\/div>\s*<\/div>\s*$/, "");
    }
    staticPages[slug] = {
      slug,
      title: h1M ? stripTags(h1M[1]) : slug,
      date: timeM ? stripTags(timeM[1]) : "",
      contentHtml: await rewriteHtmlAssets(bodyRaw),
    };
  }

  // Contact page (/lien-he)
  const contactHtml = await fetchText("/lien-he");
  const contactCtn = extractBetween(contactHtml, '<div id="container"', '<div id="footer">');
  const contactInfoM = contactCtn.match(/<div class="contact-info">([\s\S]*?)<\/div>/);
  const contactMapM = contactCtn.match(/<div class="contact-map[^"]*">([\s\S]*?)<\/div>/);

  // Hot products with downloaded thumbs
  const hotProducts = [];
  for (const hp of hotProductsRaw) {
    hotProducts.push({
      slug: hp.slug,
      name: hp.name,
      priceText: hp.priceText,
      thumb: await registerAndDownloadAsset(hp.thumb),
    });
  }

  // Home category showcases
  const homeCategories = {};
  for (const cat of categoryDefs) {
    const arr = homeCategorySlugs[cat.slug] || [];
    homeCategories[cat.slug] = [];
    for (const item of arr) {
      homeCategories[cat.slug].push({
        slug: item.slug,
        name: item.name,
        priceText: item.priceText,
        thumb: await registerAndDownloadAsset(item.thumb),
      });
    }
  }

  const output = {
    company: {
      fullName: "CÔNG TY TNHH THƯƠNG MẠI SẢN XUẤT XUẤT NHẬP KHẨU NÔNG NGHIỆP BIO GREEN",
      shortName: "CÔNG TY TNHH TM SX XNK NÔNG NGHIỆP BIO GREEN",
      brand: "PHÂN BÓN BIO GREEN",
      slogan: "Nuôi dưỡng đất lành – Vun trồng cây khỏe – Kiến tạo mùa vàng",
      address: "Tầng 14, Tòa Nhà HM Town, 412 Nguyễn Thị Minh Khai, Phường Bàn Cờ, TP Hồ Chí Minh",
      footerAddress: "412 Nguyễn Thị Minh Khai, phường Bàn Cờ, Hồ Chí Minh",
      repOffice: "71 Cao Thắng, Tân An, Buôn Ma Thuột, Đắk Lắk",
      hotline: "0934 954 145",
      hotlineTel: "0934954145",
      zaloUrl: "https://zalo.me/0706947939",
      facebookUrl: "https://www.facebook.com/profile.php?id=61593525520529",
      fanpageUrl: "https://www.facebook.com/profile.php?id=61590361354643",
      email: "nhut.nguyenbiogreen@gmail.com",
      website: "www.phanbonbiogreen.com",
    },
    home: {
      slides: [
        {
          src: "/sites/biogreen/thumbs/1920x790x1/upload/photo/chatgpt-image-161935-24-thg-8-2026-5455.png.webp",
          alt: "CÔNG TY TNHH THƯƠNG MẠI SẢN XUẤT XUẤT NHẬP KHẨU NÔNG NGHIỆP BIO GREEN",
        },
      ],
      hotProducts,
      categories: categoryDefs.map((c) => ({
        slug: c.slug,
        title: c.title,
        items: homeCategories[c.slug] || [],
      })),
      about: {
        image: "/sites/biogreen/thumbs/793x705x1/upload/news/chatgpt-image-132632-28-thg-8-2026-6085.png.webp",
        descHtml: gioithieuDescMatch ? gioithieuDescMatch[1].trim() : "",
        criteria: tieuchiItems,
      },
      whyChoose: {
        left: visaoLeft.slice(0, 3),
        right: visaoLeft.slice(3, 6),
        orbitIcons: visaoIcons,
      },
      testimonials,
      news: homeNews,
    },
    categories: categoriesData,
    allProductOrder,
    products,
    articlesBySection,
    articles,
    staticPages,
    contact: {
      infoHtml: contactInfoM ? await rewriteHtmlAssets(contactInfoM[1]) : "",
      mapHtml: contactMapM ? contactMapM[1].trim() : "",
    },
  };

  fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
  fs.writeFileSync(DATA_OUT, JSON.stringify(output, null, 2));
  fs.mkdirSync(path.dirname(ASSET_MAP_OUT), { recursive: true });
  fs.writeFileSync(
    ASSET_MAP_OUT,
    JSON.stringify(Object.fromEntries(assetMap.entries()), null, 2)
  );

  console.log(
    `Done! Products: ${Object.keys(products).length}, Articles: ${Object.keys(articles).length}, Assets mapped: ${assetMap.size}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
