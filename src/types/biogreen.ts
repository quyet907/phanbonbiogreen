export interface ProductSummary {
  slug: string;
  name: string;
  priceText: string;
  thumb: string;
}

export interface ProductDetail extends ProductSummary {
  categorySlug: string;
  categoryName: string;
  detailImage: string;
  shortDescHtml: string;
  descriptionHtml: string;
  ingredientsHtml: string;
  relatedSlugs: string[];
}

export interface CategoryInfo {
  slug: string;
  title: string;
  productSlugs: string[];
}

export interface HomeCategoryShowcase {
  slug: string;
  title: string;
  items: ProductSummary[];
}

export interface ArticleSummary {
  slug: string;
  title: string;
  thumb: string;
  excerpt: string;
}

export interface ArticleDetail extends ArticleSummary {
  section: "dich-vu" | "tuyen-dung" | "tin-tuc";
  sectionTitle: string;
  date: string;
  contentHtml: string;
}

export interface StaticPageData {
  slug: string;
  title: string;
  date: string;
  contentHtml: string;
}

export interface CriterionItem {
  icon: string;
  title: string;
}

export interface WhyChooseTextItem {
  title: string;
  desc: string;
}

export interface WhyChooseIconItem {
  icon: string;
  alt: string;
}

export interface TestimonialItem {
  quote: string;
  avatar: string;
  name: string;
  location: string;
}

export interface CompanyInfo {
  fullName: string;
  shortName: string;
  brand: string;
  slogan: string;
  address: string;
  footerAddress: string;
  repOffice: string;
  hotline: string;
  hotlineTel: string;
  zaloUrl: string;
  facebookUrl: string;
  fanpageUrl: string;
  email: string;
  website: string;
}

export interface BioGreenSiteData {
  company: CompanyInfo;
  home: {
    slides: { src: string; alt: string }[];
    hotProducts: ProductSummary[];
    categories: HomeCategoryShowcase[];
    about: {
      image: string;
      descHtml: string;
      criteria: CriterionItem[];
    };
    whyChoose: {
      left: WhyChooseTextItem[];
      right: WhyChooseTextItem[];
      orbitIcons: WhyChooseIconItem[];
    };
    testimonials: TestimonialItem[];
    news: (ArticleSummary & Pick<ArticleDetail, "date">)[];
  };
  categories: Record<string, CategoryInfo>;
  allProductOrder: string[];
  products: Record<string, ProductDetail>;
  articlesBySection: Record<string, string[]>;
  articles: Record<string, ArticleDetail>;
  staticPages: Record<string, StaticPageData>;
  contact: {
    infoHtml: string;
    mapHtml: string;
  };
}
