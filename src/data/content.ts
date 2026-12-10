import siteJson from "./site.json";

export type Product = {
  slug: string;
  title: string;
  image: string;
  price: string;
  description?: string;
};

export const site = {
  company: siteJson.company,
  companyLong: siteJson.companyLong,
  slogan: siteJson.slogan,
  tagline: siteJson.tagline,
  hotline: siteJson.hotline,
  hotlineDigits: siteJson.hotlineDigits,
  email: siteJson.email,
  address: siteJson.address,
  addressShort: siteJson.addressShort,
  office: siteJson.office,
  zalo: siteJson.zalo,
  website: siteJson.website,
};

export const products = siteJson.products as Product[];

export const nav = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;

export const productMenu = [
  { href: "/phan-npk", label: "Phân NPK" },
  { href: "/phan-bon-la-hon-hop-pk", label: "Phân bón lá hỗn hợp PK" },
  { href: "/phan-bon-la-hon-hop-nk", label: "Phân bón lá hỗn hợp NK" },
  { href: "/phan-bon-npk-vi-luong", label: "Phân bón NPK vi lượng" },
  { href: "/phanhuu-co", label: "Phân hữu cơ" },
  { href: "/phan-vi-luong", label: "Phân trung vi lượng" },
  { href: "/phan-sinh-hoc", label: "Phân sinh học" },
] as const;

export const policies = [
  {
    href: "/chinh-sach-doi-tra-san-pham",
    label: "Chính sách đổi trả sản phẩm",
  },
  { href: "/chinh-sach-van-chuyen", label: "Chính sách vận chuyển" },
  { href: "/chinh-sach-thanh-toan", label: "Chính sách thanh toán" },
  { href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" },
] as const;

export const heroCategories = [
  {
    href: "/phan-npk",
    title: "Phân NPK",
    desc: "Dinh dưỡng đầy đủ cho cây trồng",
  },
  {
    href: "/phanhuu-co",
    title: "Phân hữu cơ",
    desc: "Cải tạo đất – Tăng độ phì nhiêu An toàn – Thân thiện",
  },
  {
    href: "/phan-vi-luong",
    title: "Phân vi lượng",
    desc: "Bổ sung vi lượng thiết yếu Giúp cây trồng phát triển tối ưu",
  },
  {
    href: "/phan-sinh-hoc",
    title: "Phân sinh học",
    desc: "Cân bằng hệ sinh thái đất Nâng cao sức đề kháng cây trồng",
  },
];

export const criteria = [
  {
    title: "Giải pháp sinh học",
    image: "/sites/phanbonbiogreen/photos/tieuchi-1-11830.png.webp",
  },
  {
    title: "Phát triển bền vững",
    image: "/sites/phanbonbiogreen/photos/tieuchi-2-74161.png.webp",
  },
  {
    title: "An toàn cho cây",
    image: "/sites/phanbonbiogreen/photos/tieuchi-3-15222.png.webp",
  },
];

export const reasons = [
  {
    title: "Sản phẩm đa dạng",
    desc: "Đa dạng phân NPK, hữu cơ, vi lượng và sinh học.",
    image: "/sites/phanbonbiogreen/photos/visaochon-1-11180.png.webp",
  },
  {
    title: "Chất lượng đảm bảo",
    desc: "Chú trọng chất lượng và sự phù hợp cho cây trồng.",
    image: "/sites/phanbonbiogreen/photos/visaochon-3-45581.png.webp",
  },
  {
    title: "Đồng hành tận tâm",
    desc: "Luôn đồng hành và hỗ trợ khách hàng.",
    image: "/sites/phanbonbiogreen/photos/visaochon-6-65302.png.webp",
  },
  {
    title: "Tư vấn chuyên nghiệp",
    desc: "Tư vấn sản phẩm phù hợp với nhu cầu.",
    image: "/sites/phanbonbiogreen/photos/visaochon-5-92845.png.webp",
  },
  {
    title: "Sản phẩm đạt chuẩn",
    desc: "Sản phẩm được kiểm soát nghiêm ngặt, đảm bảo chất lượng và hiệu quả",
    image: "/sites/phanbonbiogreen/photos/visaochon-4-10134.png.webp",
  },
  {
    title: "Thương hiệu uy tín",
    desc: "Đồng hành cùng nhà nông bằng sản phẩm chất lượng và đáng tin cậy",
    image: "/sites/phanbonbiogreen/photos/visaochon-2-18933.png.webp",
  },
];

export const testimonials = [
  {
    name: "Anh Minh",
    place: "Đắk Lắk",
    image: "/sites/phanbonbiogreen/photos/profile-nghe-thuat-min-9377.jpg.webp",
    quote:
      "Sản phẩm của Bio Green đa dạng, dễ lựa chọn và được tư vấn khá kỹ. Đội ngũ hỗ trợ nhiệt tình, giao hàng nhanh. Tôi sẽ tiếp tục sử dụng và đồng hành cùng Bio Green trong thời gian tới",
  },
  {
    name: "Chị Hương",
    place: "Tiền Giang",
    image: "/sites/phanbonbiogreen/photos/chup-hinh-chan-dung-dep-1-9659.jpg.webp",
    quote:
      "Tôi khá hài lòng với sản phẩm và cách làm việc của Bio Green. Nhân viên tư vấn nhiệt tình, hỗ trợ nhanh chóng và giải đáp rõ ràng các vấn đề liên quan đến sản phẩm và hướng dẫn sử dụng rất chi tiết",
  },
  {
    name: "Anh Thành",
    place: "Đồng Nai",
    image:
      "/sites/phanbonbiogreen/photos/van-dung-khui-anh-con-trai-thoi-chua-noi-tieng-dien-mao-chai-long-vu-ra-sao-ma-tung-tu-ti-19n-1-1726738215-9-width780height975-7881.jpg.webp",
    quote:
      "Bio Green làm việc chuyên nghiệp, sản phẩm đa dạng và phù hợp với nhu cầu chăm sóc cây trồng. Tôi đánh giá cao sự tận tâm của đội ngũ và sẽ giới thiệu Bio Green đến những người quen trong ngành",
  },
  {
    name: "Anh Dũng",
    place: "Bến Tre",
    image: "/sites/phanbonbiogreen/photos/gia-chup-hinh-chan-dung-ca-nhan-tp-hcm-01-1595.jpg.webp",
    quote:
      "Đã sử dụng một số sản phẩm của Bio Green và cảm thấy khá yên tâm về chất lượng. Nhân viên tư vấn nhiệt tình, hỗ trợ chu đáo. Mong công ty tiếp tục phát triển thêm nhiều sản phẩm tốt cho nhà nông",
  },
];

export const news = [
  {
    slug: "cach-cham-soc-cay-trong-trong-mua-mua-hieu-qua",
    title: "Cách chăm sóc cây trồng trong mùa mưa hiệu quả",
    date: "28/08/2026",
    image: "/sites/phanbonbiogreen/news/dat-trong-cay-canh-1-4903.jpg.webp",
    excerpt:
      "Mùa mưa mang đến nguồn nước tự nhiên cần thiết cho cây trồng nhưng đồng thời cũng tạo ra nhiều thay đổi về độ ẩm đất, khả năng hấp thụ dinh dưỡng và điều kiện sinh trưởng của cây.",
  },
  {
    slug: "cach-bon-phan-cho-cay-trong-dung-cach-giup-cay-sinh-truong-khoe-manh",
    title: "Cách bón phân cho cây trồng đúng cách giúp cây sinh trưởng khỏe mạnh",
    date: "28/08/2026",
    image: "/sites/phanbonbiogreen/news/vi-sao-phai-bon-phan-cho-cay-trong-7364.jpg.webp",
    excerpt:
      "Bón phân là một trong những bước quan trọng trong quá trình chăm sóc cây trồng. Bón đúng loại, đúng thời điểm và đúng liều lượng mới giúp cây hấp thụ dinh dưỡng hiệu quả.",
  },
  {
    slug: "nhung-loai-phan-bon-thuong-dung-cho-cay-canh",
    title: "Những loại phân bón thường dùng cho cây cảnh",
    date: "28/08/2026",
    image:
      "/sites/phanbonbiogreen/news/4-nguyen-tac-khong-the-quen-khi-bon-phan-cho-cay-trong-8657.png.webp",
    excerpt:
      "Cây cảnh không chỉ giúp không gian sống trở nên xanh mát mà còn góp phần tạo môi trường gần gũi với thiên nhiên. Việc bổ sung dinh dưỡng đúng cách là điều cần thiết.",
  },
  {
    slug: "tim-kiem-don-vi-phan-bon-uy-tin-tai-dak-lak-lua-chon-dung-cho-nha-nong",
    title: "Tìm kiếm đơn vị phân bón uy tín tại Đắk Lắk – Lựa chọn đúng cho nhà nông",
    date: "28/08/2026",
    image:
      "/sites/phanbonbiogreen/news/cach-bon-phan-npk-cho-cay-canh-1-1200x800-5628.jpg.webp",
    excerpt:
      "Tìm kiếm đơn vị phân bón uy tín tại Đắk Lắk là nhu cầu được nhiều nhà vườn, đại lý và hộ sản xuất nông nghiệp quan tâm.",
  },
];

export const assets = {
  logo: "/sites/phanbonbiogreen/photos/logo-biogreen-photoroom-2495.png.webp",
  logoPng: "/sites/phanbonbiogreen/photos/logo-biogreen-photoroom-2495.png",
  logoFooter: "/sites/phanbonbiogreen/news/logo-footer-5088.png.webp",
  hero: "/sites/phanbonbiogreen/photos/chatgpt-image-161935-24-thg-8-2026-5455.png.webp",
  about:
    "/sites/phanbonbiogreen/news/chatgpt-image-132632-28-thg-8-2026-6085.png.webp",
  aboutDecor: "/sites/phanbonbiogreen/icons/design-gioithieu.png",
  whyLogo: "/sites/phanbonbiogreen/icons/logo-visaochon.png",
  stars: "/sites/phanbonbiogreen/icons/sao.svg",
  location: "/sites/phanbonbiogreen/img/vitri.svg",
  emailIcon: "/sites/phanbonbiogreen/img/email.svg",
  phoneIcon: "/sites/phanbonbiogreen/img/phone.svg",
  search: "/sites/phanbonbiogreen/img/icon-search.svg",
  vn: "/sites/phanbonbiogreen/img/Vietnam.png",
  en: "/sites/phanbonbiogreen/img/EN.png",
  lang: "/sites/phanbonbiogreen/img/menu-language.svg",
  zaloFloat: "/sites/phanbonbiogreen/img/zl.png",
  phoneFloat: "/sites/phanbonbiogreen/img/fp-phone.png",
  smsFloat: "/sites/phanbonbiogreen/img/fp-sms.png",
  mapFloat: "/sites/phanbonbiogreen/img/fp-chiduong.png",
  zaloBtn: "/sites/phanbonbiogreen/img/fp-zalo.png",
  messBtn: "/sites/phanbonbiogreen/img/fp-mess.png",
  fb: "/sites/phanbonbiogreen/photos/mxh-fb-2485.png",
  tt: "/sites/phanbonbiogreen/photos/mxh-tt-4683.png",
  yt: "/sites/phanbonbiogreen/photos/mxh-ytb-5582.png",
  ig: "/sites/phanbonbiogreen/photos/mxh-ig-8562.png",
};

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export function getNews(slug: string) {
  return news.find((item) => item.slug === slug);
}

export function getPage(slug: string) {
  const pages = siteJson.pages as Record<
    string,
    { title: string; text: string; images: string[] }
  >;
  return pages[slug];
}

export function pageBody(slug: string) {
  const page = getPage(slug);
  if (!page) return "";
  return page.text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 1)
    .join("\n");
}
