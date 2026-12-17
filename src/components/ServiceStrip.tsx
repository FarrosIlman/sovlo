"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { SERVICE_HIGHLIGHTS, type ServiceHighlight } from "@/data/sovlo";

function ServiceIcon({ id }: { id: ServiceHighlight["id"] }) {
  switch (id) {
    case "tailoring":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="w-6 h-6 shrink-0 text-[var(--charcoal)]"
        >
          <path d="M6 4l4 2 2-2 2 2 4-2 2 5-3 2v9H7v-9L4 9l2-5z" />
        </svg>
      );
    case "sizing":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="w-6 h-6 shrink-0 text-[var(--charcoal)]"
        >
          <rect x="3" y="8" width="18" height="8" rx="1" />
          <path d="M7 8v3M11 8v4M15 8v3M19 8v2" />
        </svg>
      );
    case "shipping":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="w-6 h-6 shrink-0 text-[var(--charcoal)]"
        >
          <path d="M3 7h11v9H3z" />
          <path d="M14 10h4l3 3v3h-7z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      );
    case "exchange":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="w-6 h-6 shrink-0 text-[var(--charcoal)]"
        >
          <path d="M4 9h14l-3-3M20 15H6l3 3" />
        </svg>
      );
  }
}

export function ServiceStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.services.ariaLabel}
      className="bg-[var(--off-white)] text-[var(--charcoal)] border-b border-[var(--taupe)]/30 py-10 lg:py-12"
    >
      <div className="sovlo-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICE_HIGHLIGHTS.map((item) => {
          const localized = t.services.items[item.id];
          return (
            <div key={item.id} className="flex items-start gap-4 text-left">
              <ServiceIcon id={item.id} />
              <div>
                <h3 className="text-[14px] font-medium text-[var(--charcoal)]">
                  {localized.title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-[1.5] text-[var(--charcoal)]">
                  {localized.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
