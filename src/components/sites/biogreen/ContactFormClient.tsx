"use client";

import { useState, type FormEvent } from "react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSent(true);
    setName("");
    setPhone("");
    setEmail("");
    setNote("");
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ tên*"
          required
          className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#127635]"
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
          placeholder="Số điện thoại*"
          required
          className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#127635]"
        />
      </div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail*"
        required
        className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#127635]"
      />
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Ghi chú"
        rows={5}
        className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#127635]"
      />
      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="bg-[#127635] text-white border border-[#127635] hover:bg-white hover:text-[#127635] transition font-bold uppercase text-sm px-6 py-2.5 rounded-md cursor-pointer"
        >
          Gửi
        </button>
        {sent && (
          <span className="text-sm font-medium text-[#127635]">
            Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.
          </span>
        )}
      </div>
    </form>
  );
}
