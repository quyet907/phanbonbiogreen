"use client";

import { useState, type FormEvent } from "react";
import { siteData } from "@/lib/biogreen";

export function QuoteSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setNote("");
  };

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

          <form className="space-y-3" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="input-contact">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Họ và Tên"
                  required
                />
              </div>
              <div className="input-contact">
                <input
                  type="text"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder="Số điện thoại"
                  required
                />
              </div>
            </div>
            <div className="input-contact">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
              />
            </div>
            <div className="input-contact">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ghi chú"
              />
            </div>
            <div className="flex items-center gap-4">
              <button type="submit" className="btn-quote-submit">
                <span>Gửi ngay</span>
                <img
                  src="/sites/biogreen/assets/img/icon-gui.svg"
                  alt="Gửi ngay"
                  width={16}
                  height={16}
                />
              </button>
              {submitted && (
                <span className="text-sm font-medium text-white bg-white/20 px-3 py-1.5 rounded-lg">
                  Đã ghi nhận yêu cầu! Chúng tôi sẽ liên hệ lại sớm nhất.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
