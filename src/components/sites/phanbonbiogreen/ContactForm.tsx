"use client";

import { useState } from "react";

import { site } from "@/data/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = encodeURIComponent(
      `Họ tên: ${name}\nĐiện thoại: ${phone}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Liên hệ từ website Bio Green")}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <p className="mt-6 rounded-2xl bg-[#f7fbf8] p-6 text-sm text-brand">
        Cảm ơn bạn đã liên hệ. Email soạn sẵn đã mở — hãy gửi để đội ngũ Bio Green nhận được.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <input
        name="name"
        required
        placeholder="Vui lòng nhập họ và tên"
        className="h-12 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-brand"
      />
      <input
        name="phone"
        required
        placeholder="Vui lòng nhập số điện thoại"
        className="h-12 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-brand"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Vui lòng nhập địa chỉ email"
        className="h-12 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-brand"
      />
      <textarea
        name="message"
        rows={5}
        placeholder="Nội dung"
        className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-brand"
      />
      <button
        type="submit"
        className="rounded-full bg-brand px-8 py-3 text-sm font-extrabold uppercase text-white"
      >
        Gửi liên hệ
      </button>
    </form>
  );
}
