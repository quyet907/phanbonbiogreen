"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { siteData } from "@/lib/biogreen";

type NavLink = { href: string; label: string; children?: { href: string; label: string }[] };

const LEFT_LINKS: NavLink[] = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  {
    href: "/san-pham",
    label: "Sản phẩm",
    children: [
      { href: "/phan-npk", label: "Phân NPK" },
      { href: "/phanhuu-co", label: "Phân Hữu Cơ" },
      { href: "/phan-vi-luong", label: "Phân Trung Vi Lượng" },
      { href: "/phan-sinh-hoc", label: "Phân Vi sinh" },
    ],
  },
  { href: "/dich-vu", label: "Dịch vụ" },
];

const RIGHT_LINKS: NavLink[] = [
  { href: "/tuyen-dung", label: "Tuyển dụng" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/lien-he", label: "Liên hệ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = keyword.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/tim-kiem?keyword=${encodeURIComponent(trimmed)}`);
  };

  return (
    <>
      <div id="header">
        <div className="center header-inner">
          <span className="header-addr">
            <img
              src="/sites/biogreen/assets/img/vitri.svg"
              alt={siteData.company.fullName}
              width={16}
              height={16}
            />
            {siteData.company.address}
          </span>
          <a href={`mailto:${siteData.company.email}`}>
            <img
              src="/sites/biogreen/assets/img/email.svg"
              alt={siteData.company.fullName}
              width={16}
              height={16}
            />
            {siteData.company.email}
          </a>
          <a href={`tel:${siteData.company.hotlineTel}`}>
            <img
              src="/sites/biogreen/assets/img/phone.svg"
              alt={siteData.company.fullName}
              width={16}
              height={16}
            />
            <span>Hotline: </span>
            {siteData.company.hotline}
          </a>
          <div className="google-dich">
            <div className="language-current">
              <img
                src="/sites/biogreen/assets/img/Vietnam.png"
                alt="Tiếng Việt"
                width={28}
                height={19}
              />
            </div>
            <button
              type="button"
              className="language-menu"
              aria-label="Chọn ngôn ngữ"
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <img
                src="/sites/biogreen/assets/img/menu-language.svg"
                alt="Ngôn ngữ"
                width={18}
                height={18}
              />
            </button>
            {langOpen && (
              <div className="language-dropdown">
                <button
                  type="button"
                  onClick={() => setLangOpen(false)}
                  className="flex items-center gap-2 text-xs font-semibold text-[#075c9f] w-full text-left py-1"
                >
                  <img
                    src="/sites/biogreen/assets/img/Vietnam.png"
                    alt="Tiếng Việt"
                    width={22}
                    height={15}
                  />
                  Tiếng Việt
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <nav id="menu" aria-label="Menu chính">
        <div className="center menu-inner">
          <ul className="menu-left">
            {LEFT_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? "active" : ""}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul>
                    {item.children.map((sub) => (
                      <li key={sub.href}>
                        <Link href={sub.href}>{sub.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="logo">
            <Link href="/">
              <img
                src="/sites/biogreen/assets/img/logo-asanzo.webp"
                alt="Asanzo"
                width={88}
                height={88}
              />
            </Link>
          </div>

          <ul className="menu-right">
            {RIGHT_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? "active" : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="btn-search">
              <button
                type="button"
                aria-label="Tìm kiếm"
                onClick={() => setSearchOpen((prev) => !prev)}
              >
                <img
                  src="/sites/biogreen/assets/img/icon-search.svg"
                  alt="Tìm kiếm"
                  width={20}
                  height={20}
                />
              </button>
              {searchOpen && (
                <form className="search_box_hide" onSubmit={handleSearch}>
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Nhập từ khóa cần tìm..."
                    autoFocus
                  />
                </form>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Header */}
      <div id="menu-mobile">
        <div className="mobile-nav-row">
          <button
            type="button"
            aria-label="Mở menu"
            onClick={() => setMobileOpen(true)}
            className="mobile-menu-toggle"
          >
            <Menu size={24} />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/sites/biogreen/assets/img/logo-asanzo.webp"
              alt="Asanzo"
              width={44}
              height={44}
              className="object-contain"
            />
          </Link>
          <form role="search" className="mobile-search" onSubmit={handleSearch}>
            <input
              type="search"
              aria-label="Tìm kiếm sản phẩm"
              placeholder="Tìm sản phẩm..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit" aria-label="Tìm kiếm">
              <Search size={19} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[200] flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[82%] max-w-[320px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="font-bold text-[#075c9f] text-base">
                PHÂN BÓN ASANZO
              </span>
              <button
                type="button"
                aria-label="Đóng menu"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-full bg-gray-100 text-gray-700"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSearch} className="p-3 border-b border-gray-100">
              <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2">
                <Search size={16} className="text-gray-500" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Tìm kiếm sản phẩm..."
                  className="bg-transparent text-sm w-full outline-none"
                />
              </div>
            </form>
            <div className="flex-1 overflow-y-auto py-2 px-3">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
                <div key={item.href} className="mb-1">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg font-semibold text-sm ${
                      isActive(item.href)
                        ? "bg-sky-50 text-[#075c9f]"
                        : "text-gray-800 hover:bg-gray-50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown size={16} className="text-gray-400" />
                    )}
                  </Link>
                  {item.children && (
                    <div className="pl-4 mt-1 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-1.5 text-sm text-gray-600 hover:text-[#075c9f]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <a
                href={`tel:${siteData.company.hotlineTel}`}
                className="block w-full text-center bg-[#075c9f] text-white font-bold py-2.5 rounded-xl text-sm"
              >
                Hotline: {siteData.company.hotline}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
