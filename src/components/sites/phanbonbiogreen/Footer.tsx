import Link from "next/link";

import { assets, nav, policies, site } from "@/data/content";

export function Footer() {
  return (
    <footer className="mt-auto bg-[linear-gradient(180deg,#0e6a2e_0%,#0a5224_55%,#083f1c_100%)] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={assets.logoFooter} alt={site.company} className="mb-4 h-12 w-auto" />
          <p className="text-sm leading-6 text-white/90">
            Nuôi dưỡng đất lành – Vun trồng cây khỏe – Kiến tạo mùa vàng
          </p>
          <p className="mt-4 text-sm">Email {site.email}</p>
          <p className="text-sm">Hotline {site.hotline}</p>
        </div>
        <div>
          <h3 className="footer-tit">Thông tin liên hệ</h3>
          <p className="mb-3 text-sm leading-6">Địa chỉ: {site.addressShort}</p>
          <p className="mb-3 text-sm leading-6">Địa chỉ văn phòng đại diện: {site.office}</p>
          <p className="mb-3 text-sm">Hotline: {site.hotline}</p>
          <p className="mb-3 text-sm">Email: {site.email}</p>
          <p className="text-sm">Website: {site.website}</p>
        </div>
        <div>
          <h3 className="footer-tit">Danh mục</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#E8AE30]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer-tit">Các chính sách</h3>
          <ul className="space-y-2 text-sm">
            {policies.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#E8AE30]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            <img src={assets.fb} alt="Facebook" className="h-11 w-11" />
            <img src={assets.tt} alt="TikTok" className="h-11 w-11" />
            <img src={assets.yt} alt="YouTube" className="h-11 w-11" />
            <img src={assets.ig} alt="Instagram" className="h-11 w-11" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/85">
        © 2026 {site.companyLong}
      </div>
    </footer>
  );
}
