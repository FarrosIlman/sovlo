"use client";

import { FormEvent, useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();

    if (!EMAIL_PATTERN.test(cleaned)) {
      setStatus({
        type: "error",
        message: "Email belum valid. Periksa lagi, contoh: nama@email.com.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "Sudah terdaftar. Kabar berikutnya akan kami kirim ke email kamu.",
    });
    setEmail("");
  };

  return (
    <section
      id="daftar-kabar"
      aria-labelledby="daftar-kabar-heading"
      className="bg-[var(--off-white)] text-[var(--charcoal)] border-t border-[var(--taupe)]/30 py-16 lg:py-20"
    >
      <div className="sovlo-container grid grid-cols-1 lg:grid-cols-2 items-end gap-8">
        <div className="flex flex-col items-start text-left">
          <h2
            id="daftar-kabar-heading"
            className="sovlo-section-title text-[var(--charcoal)]"
          >
            Dapatkan kabar koleksi berikutnya
          </h2>
          <p className="mt-3 max-w-[46ch] text-[15px] text-[var(--charcoal)]">
            Terima pemberitahuan saat koleksi baru dan stok ukuran kembali tersedia.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-[480px] flex flex-col items-start text-left"
        >
          <label
            htmlFor="newsletter-email"
            className="text-[15px] font-medium text-[var(--charcoal)]"
          >
            Alamat email
          </label>
          <div className="mt-[var(--space-1)] w-full flex flex-col sm:flex-row sm:items-end gap-[var(--space-2)]">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@email.com"
              aria-invalid={status.type === "error"}
              aria-describedby="newsletter-feedback"
              className="w-full bg-transparent border-0 border-b border-[var(--charcoal)] py-2 text-[var(--charcoal)] placeholder:text-[var(--charcoal)]/50 rounded-none"
            />
            <button
              type="submit"
              className="sovlo-btn-text shrink-0 bg-[var(--charcoal)] text-[var(--off-white)] px-[var(--space-3)] py-[var(--space-2)] rounded-[var(--radius)] hover:bg-[var(--espresso)] transition-colors cursor-pointer"
            >
              Daftar
            </button>
          </div>
          <p
            id="newsletter-feedback"
            role="status"
            aria-live="polite"
            className="mt-[var(--space-2)] min-h-[1.5em] max-w-[65ch] text-[15px] text-[var(--charcoal)]"
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
