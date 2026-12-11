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
          className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#075c9f]"
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
          placeholder="Số điện thoại*"
          required
          className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#075c9f]"
        />
      </div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail*"
        required
        className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#075c9f]"
      />
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Ghi chú"
        rows={5}
        className="w-full rounded-md border border-gray-200 bg-[#fafafa] px-3.5 py-2.5 text-sm outline-none focus:border-[#075c9f]"
      />
      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="bg-[#075c9f] text-white border border-[#075c9f] hover:bg-white hover:text-[#075c9f] transition font-bold uppercase text-sm px-6 py-2.5 rounded-md cursor-pointer"
        >
          Gửi
        </button>
        {sent && (
          <span className="text-sm font-medium text-[#075c9f]">
            Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.
          </span>
        )}
      </div>
    </form>
  );
}
