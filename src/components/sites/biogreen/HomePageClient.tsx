"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Crown, Droplet, FlaskConical, Leaf, Sprout, Wheat } from "lucide-react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { siteData } from "@/lib/biogreen";
import { ProductCard } from "./ProductCard";
import { QuoteSection } from "./QuoteSection";

const mobileCategories = {
  "phan-npk": { icon: Wheat, description: "Dinh dưỡng cân đối" },
  "phanhuu-co": { icon: Sprout, description: "Cải tạo đất" },
  "phan-vi-luong": { icon: Droplet, description: "Bổ sung vi lượng" },
  "phan-sinh-hoc": { icon: FlaskConical, description: "Cân bằng hệ sinh thái đất" },
};

export function HomePageClient() {
  const { home, company } = siteData;

  return (
    <>
      {/* Hero Banner */}
      <section className="slideshow">
        {home.slides.map((slide, index) => (
          <picture key={slide.src}>
            {index === 0 && (
              <source
                media="(max-width: 639px)"
                srcSet="/sites/biogreen/assets/img/banner-asanzo-mobile-480.webp 480w,
                  /sites/biogreen/assets/img/banner-asanzo-mobile-960.webp 960w,
                  /sites/biogreen/assets/img/banner-asanzo-mobile-1440.webp 1440w,
                  /sites/biogreen/assets/img/banner-asanzo-mobile-1920.webp 1920w"
                sizes="calc(100vw - 16px)"
                width={480}
                height={480}
              />
            )}
            <img src={slide.src} alt={slide.alt} width={1448} height={715} />
          </picture>
        ))}
      </section>

      <section className="mobile-categories" aria-labelledby="mobile-categories-title">
        <h2 id="mobile-categories-title">
          <Leaf size={18} aria-hidden="true" /> Danh mục sản phẩm <Leaf size={18} aria-hidden="true" />
        </h2>
        <ul>
          {home.categories.map((category) => {
            const details = mobileCategories[category.slug as keyof typeof mobileCategories];
            const Icon = details?.icon ?? Leaf;
            return (
              <li key={category.slug}>
                <Link href={`/${category.slug}`}>
                  <Icon size={28} aria-hidden="true" />
                  <strong>{category.title}</strong>
                  {details && <span>{details.description}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Sản phẩm nổi bật */}
      <section id="producthot">
        <div className="center">
          <div className="title-main title-producthot">
            <h2>
              <Crown className="mobile-featured-icon" size={20} aria-hidden="true" />
              SẢN PHẨM NỔI BẬT CỦA <span>ASANZO</span>
            </h2>
          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={4}
            loop={home.hotProducts.length > 4}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 2, spaceBetween: 10 },
              540: { slidesPerView: 2, spaceBetween: 16 },
              900: { slidesPerView: 3, spaceBetween: 20 },
              1180: { slidesPerView: 4, spaceBetween: 20 },
            }}
          >
            {home.hotProducts.map((product) => (
              <SwiperSlide key={product.slug}>
                <ProductCard product={product} variant="hot" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="name-cty">ASANZO</div>
      </section>

      {/* Sản phẩm chúng tôi cung cấp */}
      <section id="sanpham">
        <div className="center">
          <div className="title-main title-sanpham">
            <h2>
              Sản phẩm chúng tôi <span>cung cấp</span>
            </h2>
          </div>
        </div>

        {home.categories.map((cat) => (
          <div key={cat.slug} className="product center">
            <div className="title-sanphamcap1">
              <span>{cat.title}</span>
              <Link className="btn-sanpham-all" href={`/${cat.slug}`}>
                Xem tất cả
                <img
                  src="/sites/biogreen/assets/img/icon-arrow.svg"
                  alt=""
                  width={13}
                  height={13}
                />
              </Link>
            </div>

            <Swiper
              spaceBetween={20}
              slidesPerView={4}
              loop={cat.items.length > 4}
              breakpoints={{
                0: { slidesPerView: 2, spaceBetween: 10 },
                540: { slidesPerView: 2, spaceBetween: 16 },
                900: { slidesPerView: 3, spaceBetween: 20 },
                1180: { slidesPerView: 4, spaceBetween: 20 },
              }}
            >
              {cat.items.map((item) => (
                <SwiperSlide key={`${cat.slug}-${item.slug}`}>
                  <ProductCard product={item} variant="overlay" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))}
      </section>

      {/* Giới thiệu */}
      <section id="gioithieu">
        <div className="center gioithieu-wrap">
          <div className="gioithieu-img">
            <Link href="/gioi-thieu" className="scale-img">
              <img
                src={home.about.image}
                alt="Logo Asanzo và dòng chữ Đồng hành cùng nhà nông Việt"
                width={1672}
                height={941}
              />
            </Link>
          </div>

          <div className="gioithieu-content">
            <img
              className="design-gioithieu"
              src="/sites/biogreen/assets/img/design-gioithieu.png"
              alt=""
            />
            <div className="title-main title-gioithieu">
              <span>Giới thiệu về</span>
              <h2>{company.shortName}</h2>
              <div
                className="gioithieu-desc"
                dangerouslySetInnerHTML={{ __html: home.about.descHtml }}
              />
            </div>

            <div className="tieuchi">
              {home.about.criteria.map((cr) => (
                <div key={cr.title} className="tieuchi-item">
                  <div className="tieuchi-img">
                    <img src={cr.icon} alt={cr.title} width={64} height={64} />
                  </div>
                  <p className="tieuchi-name">{cr.title}</p>
                </div>
              ))}
            </div>

            <Link className="btn-gioithieu" href="/gioi-thieu">
              Tìm hiểu thêm
              <img
                src="/sites/biogreen/assets/img/icon-arrow.svg"
                alt=""
                width={13}
                height={13}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Vì sao chọn ASANZO */}
      <section id="visaochon">
        <div className="center">
          <div className="title-main title-visaochon">
            <h2>
              Vì sao chọn <span>ASANZO</span>
            </h2>
          </div>

          <div className="visaochon-container">
            <div className="visaochon-content visaochon-content-left">
              {home.whyChoose.left.map((item) => (
                <div key={item.title} className="visaochon-content-item">
                  <div className="visaochon-content-text">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="visaochon-center">
              <div className="visaochon">
                <div className="visaochon-circle" />
                <div className="visaochon-track">
                  {home.whyChoose.orbitIcons.map((iconItem, idx) => (
                    <div
                      key={iconItem.alt || idx}
                      className="visaochon-item"
                      style={
                        {
                          "--i": idx,
                          "--total": home.whyChoose.orbitIcons.length,
                        } as CSSProperties
                      }
                    >
                      <div className="visaochon-icon">
                        <img
                          className="visao-icon"
                          src={iconItem.icon}
                          alt={iconItem.alt}
                          width={42}
                          height={42}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="visaochon-logo">
                  <img
                    src="/sites/biogreen/assets/img/logo-asanzo.webp"
                    alt="Asanzo"
                    width={344}
                    height={344}
                    className="rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="visaochon-content visaochon-content-right">
              {home.whyChoose.right.map((item) => (
                <div key={item.title} className="visaochon-content-item">
                  <div className="visaochon-content-text">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Khách hàng nói gì về ASANZO */}
      <section id="khachhang">
        <div className="center">
          <div className="khachhang-top">
            <div className="title-main title-khachhang">
              <h2>
                Khách hàng nói gì về <span>ASANZO</span>
              </h2>
              <p>
                Khám phá những trải nghiệm thực tế và đánh giá chân thành từ
                khách hàng đã tin tưởng ASANZO
              </p>
            </div>
            <div className="khachhang-button">
              <button
                type="button"
                className="khachhang-button-prev khachhang-button-swiper"
                aria-label="Đánh giá trước"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="khachhang-button-next khachhang-button-swiper"
                aria-label="Đánh giá tiếp"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".khachhang-button-next",
              prevEl: ".khachhang-button-prev",
            }}
            spaceBetween={20}
            slidesPerView={3}
            loop={home.testimonials.length > 3}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1100: { slidesPerView: 3, spaceBetween: 20 },
            }}
          >
            {home.testimonials.map((t) => (
              <SwiperSlide key={t.name} className="!h-auto">
                <article className="khachhang-item">
                  <header className="khachhang-box-name">
                    <img src={t.avatar} alt="" width={56} height={56} />
                    <div className="khachhang-name">
                      <h3>{t.name}</h3>
                      <span>{t.location}</span>
                    </div>
                  </header>
                  <div className="khachhang-content">
                    <img
                      src="/sites/biogreen/assets/img/sao.svg"
                      alt="5 sao"
                      width={110}
                      height={20}
                    />
                    <blockquote className="khachhang-desc">{t.quote}</blockquote>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Tin tức nông nghiệp */}
      <section id="tintuc">
        <div className="center">
          <div className="title-main title-tintuc">
            <h2>
              Tin tức <span>nông nghiệp</span>
            </h2>
          </div>

          <div className="tintuc">
            <Swiper
              className="tintucSwiper"
              spaceBetween={20}
              slidesPerView={3}
              loop={home.news.length > 3}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 16 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1100: { slidesPerView: 3, spaceBetween: 20 },
              }}
            >
              {home.news.map((post) => (
                <SwiperSlide key={post.slug}>
                  <article className="tintuc-item">
                    <div className="tintuc-img">
                      <Link href={`/${post.slug}`} className="scale-img">
                        <img
                          src={post.thumb}
                          alt={post.title}
                          loading="lazy"
                        />
                      </Link>
                    </div>
                    <div className="tintuc-content">
                      <p className="news-time">{post.date}</p>
                      <h3 className="tintuc-name">
                        <Link
                          className="text-split text-split-2"
                          href={`/${post.slug}`}
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="tintuc-desc text-split text-split-2">
                        {post.excerpt}
                      </p>
                      <Link className="btn-tintuc" href={`/${post.slug}`}>
                        Xem thêm
                        <img
                          src="/sites/biogreen/assets/img/arrow-all.svg"
                          alt=""
                          width={12}
                          height={12}
                        />
                      </Link>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <Link className="btn-all-tintuc" href="/tin-tuc">
            Xem tất cả
            <img
              src="/sites/biogreen/assets/img/icon-arrow.svg"
              alt=""
              width={13}
              height={13}
            />
          </Link>
        </div>
      </section>

      {/* Đăng ký nhận báo giá */}
      <QuoteSection />
    </>
  );
}
