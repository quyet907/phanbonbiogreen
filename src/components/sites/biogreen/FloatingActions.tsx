"use client";

import { useEffect, useState } from "react";
import { ChevronUp, MessageCircle, Phone } from "lucide-react";
import { siteData } from "@/lib/biogreen";

export function FloatingActions() {
  const [scrollRatio, setScrollRatio] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 150);
      setScrollRatio(total > 0 ? Math.min(1, Math.max(0, y / total)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollRatio);

  return (
    <>
      <div className="contact-dock">
        <a
          className="btn-frame btn-frame-phone"
          href={`tel:${siteData.company.hotlineTel}`}
          aria-label={`Gọi ${siteData.company.hotline}`}
        >
          <div className="kenit-alo-circle" />
          <div className="kenit-alo-circle-fill" />
          <i>
            <Phone size={22} />
          </i>
        </a>

        <a
          className="btn-zalo btn-frame"
          target="_blank"
          rel="noopener noreferrer"
          href={siteData.company.zaloUrl}
          aria-label="Liên hệ Zalo"
        >
          <div className="kenit-alo-circle" />
          <div className="kenit-alo-circle-fill" />
          <i>
            <img src="/sites/biogreen/assets/images/zl.png" alt="Zalo" />
          </i>
        </a>

        <a
          href="https://m.me/pham.pham.290297"
          target="_blank"
          rel="noopener noreferrer"
          className="js-facebook-messenger-box"
          aria-label="Facebook Messenger"
        >
          <MessageCircle size={24} color="#ffffff" />
        </a>
      </div>

      {visible && (
        <button
          type="button"
          className="progress-wrap"
          aria-label="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 50 50"
          >
            <circle
              cx="25"
              cy="25"
              r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2.5"
            />
            <circle
              cx="25"
              cy="25"
              r={radius}
              fill="none"
              stroke="#075c9f"
              strokeWidth="2.5"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <ChevronUp size={18} className="text-[#075c9f] relative z-10" />
        </button>
      )}
    </>
  );
}
