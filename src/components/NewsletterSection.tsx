"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterSection() {
  const { locale, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusType, setStatusType] = useState<
    "success" | "error" | "server_error" | null
  >(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();

    if (!EMAIL_PATTERN.test(cleaned)) {
      setStatusType("error");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned, locale }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        if (data && data.code === "invalid_email") {
          setStatusType("error");
        } else {
          setStatusType("server_error");
        }
        return;
      }

      setStatusType("success");
      setEmail("");
    } catch {
      setStatusType("server_error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusMessage =
    statusType === "success"
      ? t.newsletter.successMsg
      : statusType === "error"
      ? t.newsletter.errorMsg
      : statusType === "server_error"
      ? t.newsletter.serverErrorMsg
      : "";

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
            {t.newsletter.heading}
          </h2>
          <p className="mt-3 max-w-[46ch] text-[15px] text-[var(--charcoal)]">
            {t.newsletter.subtitle}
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
            {t.newsletter.emailLabel}
          </label>
          <div className="mt-[var(--space-1)] w-full flex flex-col sm:flex-row sm:items-end gap-[var(--space-2)]">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (statusType !== null) setStatusType(null);
              }}
              placeholder={t.newsletter.placeholder}
              aria-invalid={statusType === "error"}
              aria-describedby="newsletter-feedback"
              className="w-full bg-transparent border-0 border-b border-[var(--charcoal)] py-2 text-[var(--charcoal)] placeholder:text-[var(--charcoal)]/50 rounded-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="sovlo-btn-text shrink-0 bg-[var(--charcoal)] text-[var(--off-white)] px-[var(--space-3)] py-[var(--space-2)] rounded-[var(--radius)] hover:bg-[var(--espresso)] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t.newsletter.submittingBtn : t.newsletter.submitBtn}
            </button>
          </div>
          <p
            id="newsletter-feedback"
            role="status"
            aria-live="polite"
            className="mt-[var(--space-2)] min-h-[1.5em] max-w-[65ch] text-[15px] text-[var(--charcoal)]"
          >
            {statusMessage}
          </p>
        </form>
      </div>
    </section>
  );
}
