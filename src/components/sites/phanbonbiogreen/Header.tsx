"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { assets, nav, productMenu, site } from "@/data/content";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    const value = query.trim();
    setSearchOpen(false);
    setOpen(false);
    router.push(value ? `/san-pham?q=${encodeURIComponent(value)}` : "/san-pham");
  }

  return (
    <header className="relative z-40 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="bg-brand text-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-2 text-[13px] font-medium">
          <p className="hidden min-w-0 items-center gap-2 truncate md:flex">
            <img src={assets.location} alt="" className="h-5 w-5 shrink-0" />
            <span className="truncate">{site.address}</span>
          </p>
          <div className="flex flex-1 items-center justify-end gap-4">
            <a className="hidden items-center gap-2 sm:flex" href={`mailto:${site.email}`}>
              <img src={assets.emailIcon} alt="" className="h-5 w-5" />
              {site.email}
            </a>
            <a className="flex items-center gap-2" href={`tel:${site.hotlineDigits}`}>
              <img src={assets.phoneIcon} alt="" className="h-5 w-5" />
              Hotline: {site.hotline}
            </a>
            <button
              type="button"
              className="flex items-center gap-1"
              aria-label="Ngôn ngữ"
            >
              <img src={assets.vn} alt="Tiếng Việt" className="h-4 w-6 object-cover" />
              <img src={assets.lang} alt="" className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="lg:hidden"
              aria-label="Mở menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="block h-0.5 w-5 bg-white" />
              <span className="mt-1 block h-0.5 w-5 bg-white" />
              <span className="mt-1 block h-0.5 w-5 bg-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1280px] items-center justify-between px-2 lg:px-4">
        <nav className="hidden flex-1 items-center justify-end gap-1 pr-24 lg:flex">
          {nav.slice(0, 4).map((item) => (
            <NavLink key={item.href} href={item.href} active={isActive(pathname, item.href)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          href="/"
          className="absolute left-1/2 top-0 z-20 flex h-[78px] w-[92px] -translate-x-1/2 items-end justify-center rounded-b-[46px] bg-white shadow-[0_8px_18px_rgba(18,118,53,0.18)]"
        >
          <img src={assets.logo} alt={site.company} className="mb-1 h-[62px] w-auto" />
        </Link>

        <nav className="hidden flex-1 items-center justify-start gap-1 pl-24 lg:flex">
          {nav.slice(4).map((item) => (
            <NavLink key={item.href} href={item.href} active={isActive(pathname, item.href)}>
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="ml-2 grid h-11 w-11 place-items-center"
            aria-label="Tìm kiếm"
            onClick={() => setSearchOpen((value) => !value)}
          >
            <img src={assets.search} alt="" className="h-5 w-5" />
          </button>
        </nav>
      </div>

      {searchOpen ? (
        <form onSubmit={submitSearch} className="border-t border-brand/10 bg-white px-4 py-3">
          <div className="mx-auto flex max-w-[640px] overflow-hidden rounded-full border border-brand/20">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nhập từ khóa cần tìm..."
              className="h-11 flex-1 px-4 text-sm outline-none"
            />
            <button type="submit" className="bg-brand px-5 text-sm font-semibold text-white">
              Tìm
            </button>
          </div>
        </form>
      ) : null}

      {open ? (
        <div className="border-t border-brand/10 bg-white lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-black/5 px-4 py-3 text-sm font-extrabold uppercase text-brand"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="px-4 py-3">
            <p className="mb-2 text-xs font-bold uppercase text-brand">Sản phẩm</p>
            {productMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-1.5 text-sm text-neutral-700"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`relative px-3 text-[13px] font-extrabold uppercase tracking-wide text-brand ${
        active ? "after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:bg-brand" : ""
      }`}
    >
      {children}
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
