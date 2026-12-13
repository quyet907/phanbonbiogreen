import Link from "next/link";
import { POLICY_SLUGS, siteData } from "@/lib/biogreen";

const POLICY_LABELS: Record<string, string> = {
  "chinh-sach-doi-tra-san-pham": "Chính sách đổi trả sản phẩm",
  "chinh-sach-van-chuyen": "Chính sách vận chuyển",
  "chinh-sach-thanh-toan": "Chính sách thanh toán",
  "chinh-sach-bao-mat": "Chính sách bảo mật",
};

export function SiteFooter() {
  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="center footer-top-inner">
          <div className="logo-footer">
            <Link href="/">
              <img
                src="/sites/biogreen/assets/img/logo-asanzo.webp"
                alt="Asanzo"
                width={80}
                height={80}
                className="rounded-full"
                loading="lazy"
              />
            </Link>
          </div>
          <ul className="footer-mxh">
            <li>
              <a
                href={siteData.company.fanpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <img
                  src="/sites/biogreen/thumbs/46x46x1/upload/photo/mxh-fb-2485.png"
                  alt="Facebook"
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@asz2309_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <img
                  src="/sites/biogreen/thumbs/46x46x1/upload/photo/mxh-tt-4683.png"
                  alt="Tiktok"
                />
              </a>
            </li>
            <li>
              <a href={siteData.company.fanpageUrl} target="_blank" rel="noopener noreferrer" aria-label="Mở Facebook">
                <img
                  src="/sites/biogreen/thumbs/46x46x1/upload/photo/mxh-ytb-5582.png"
                  alt="Youtube"
                />
              </a>
            </li>
            <li>
              <a href={siteData.company.fanpageUrl} target="_blank" rel="noopener noreferrer" aria-label="Mở Facebook">
                <img
                  src="/sites/biogreen/thumbs/46x46x1/upload/photo/mxh-ig-8562.png"
                  alt="Instagram"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-center">
        <div className="center footer-vien-top">
          <img
            src="/sites/biogreen/assets/img/Rectangle.png"
            alt={siteData.company.fullName}
            width={1281}
            height={5}
            loading="lazy"
          />
        </div>
        <div className="center footer-grid">
          <div className="footer-1">
            <div className="footer-tit">Thông tin liên hệ</div>
            <div className="footer-content">
              <p>Địa chỉ: {siteData.company.footerAddress}</p>
              <p>Địa chỉ văn phòng đại diện: {siteData.company.repOffice}</p>
              <p>Hotline: {siteData.company.hotline}</p>
              <p>Email: {siteData.company.email}</p>
              <p>Website: {siteData.company.website}</p>
            </div>
          </div>

          <div className="footer-2">
            <div className="footer-tit">Các chính sách</div>
            <ul className="footer-list">
              {POLICY_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link href={`/${slug}`}>{POLICY_LABELS[slug]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-3">
            <div className="footer-tit">Fanpage</div>
            <div id="fanpage-facebook">
              <a
                href={siteData.company.fanpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[10px] bg-white/10 border border-white/25 p-4 text-white hover:bg-white/20 transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="/sites/biogreen/assets/img/logo-asanzo.webp"
                    alt="ASANZO Fanpage"
                    width={48}
                    height={48}
                    loading="lazy"
                    className="w-12 h-12 rounded-full bg-white p-1 object-contain"
                  />
                  <div>
                    <div className="font-bold text-sm leading-snug text-white">
                      Phân Bón ASANZO
                    </div>
                    <div className="text-xs text-white mt-0.5">
                      Theo dõi trang trên Facebook →
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="center footer-vien-bottom">
          <img
            src="/sites/biogreen/assets/img/Rectangle.png"
            alt={siteData.company.fullName}
            width={1281}
            height={5}
            loading="lazy"
          />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="center">
          <div className="copyright">
            © 2026{" "}
            <span>{siteData.company.fullName}</span>. Design by{" "}
            <a
              href="https://vinasoftware.com.vn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vina Software (VNS)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
