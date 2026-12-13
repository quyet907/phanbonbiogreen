import { siteData } from "@/lib/biogreen";

export function QuoteSection() {
  return (
    <section id="dkbaogia">
      <div className="center dkbaogia-wrap">
        <div className="dkbaogia-left">
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <filter id="asanzo-white" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
              {/* Use the red channel to distinguish the blue artwork from its white background. */}
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1
                        0 0 0 0 1
                        0 0 0 0 1
                        -1.25 0 0 0 1.22"
              />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </svg>
          <img
            className="dkbaogia-logo"
            src="/sites/biogreen/assets/img/logo-asanzo.webp"
            alt="Asanzo"
            width={128}
            height={128}
            loading="lazy"
          />
          <div className="title-content-dkbaogia">
            <h2>{siteData.company.brand}</h2>
            <p>{siteData.company.slogan}</p>
          </div>
          <div className="btn-content-dkbaogia">
            <a href={`mailto:${siteData.company.email}`}>
              <span>Email</span>
              {siteData.company.email}
            </a>
            <a href={`tel:${siteData.company.hotlineTel}`}>
              <span>Hotline</span>
              {siteData.company.hotline}
            </a>
          </div>
        </div>

        <div className="dkbaogia-right">
          <div className="title-main title-dkbaogia">
            <span>Liên hệ</span>
            <h2>Đăng ký nhận báo giá</h2>
          </div>

          <form
            className="space-y-3"
            action={`https://formsubmit.co/${siteData.company.email}`}
            method="POST"
          >
            <input type="hidden" name="_subject" value="Yêu cầu báo giá từ website ASANZO" />
            <input type="hidden" name="_template" value="table" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="input-contact">
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  aria-label="Họ và tên"
                  placeholder="Họ và Tên"
                  required
                />
              </div>
              <div className="input-contact">
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  aria-label="Số điện thoại"
                  placeholder="Số điện thoại"
                  required
                />
              </div>
            </div>
            <div className="input-contact">
              <input
                type="email"
                name="email"
                autoComplete="email"
                aria-label="Email"
                placeholder="Email"
                required
              />
            </div>
            <div className="input-contact">
              <textarea
                name="message"
                aria-label="Ghi chú"
                placeholder="Ghi chú"
              />
            </div>
            <div className="flex items-center gap-4">
              <button type="submit" className="btn-quote-submit">
                <span>Gửi ngay</span>
                <img
                  src="/sites/biogreen/assets/img/icon-gui.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
