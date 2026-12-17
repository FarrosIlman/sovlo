"use client";

import Link from "next/link";
import { CopyrightYear } from "@/components/CopyrightYear";
import { useLanguage } from "@/components/LanguageProvider";
import { SovloMonogram, SovloWordmark } from "@/components/SovloBrand";
import { buildWhatsAppUrl } from "@/data/sovlo";

export function Footer() {
  const { t } = useLanguage();
  const waMain = buildWhatsAppUrl(t.footer.waMessages.main);
  const waShipping = buildWhatsAppUrl(t.footer.waMessages.shipping);
  const waExchange = buildWhatsAppUrl(t.footer.waMessages.exchange);

  return (
    <footer
      data-surface="dark"
      className="bg-[var(--charcoal)] text-[var(--off-white)] py-[var(--space-4)]"
    >
      <div className="sovlo-container grid grid-cols-1 md:grid-cols-3 gap-[var(--space-3)] text-left items-start">
        <div className="flex flex-col items-start gap-[var(--space-2)]">
          <SovloWordmark variant="light" className="w-32" />
          <p className="text-[var(--off-white)] max-w-[32ch]">
            Essential Forms, Quiet Presence.
          </p>
          <p className="text-[13px] text-[var(--off-white)]/80">
            {t.footer.since}
          </p>
          <SovloMonogram variant="light" tonal decorative className="w-12" />
        </div>

        <nav aria-label={t.footer.ariaChannels} className="flex flex-col items-start gap-[var(--space-1)]">
          <a
            href="https://instagram.com/wearsovlo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            Instagram
          </a>
          <a
            href={waMain}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            WhatsApp
          </a>
          <span className="text-[var(--off-white)]/70">
            {t.footer.marketplaceComingSoon}
          </span>
        </nav>

        <nav aria-label={t.footer.ariaServices} className="flex flex-col items-start gap-[var(--space-1)]">
          <Link
            href="/#panduan-ukuran"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            {t.footer.links.sizeGuide}
          </Link>
          <a
            href={waShipping}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            {t.footer.links.shipping}
          </a>
          <a
            href={waExchange}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            {t.footer.links.exchange}
          </a>
          <p className="mt-[var(--space-2)] text-[14px] text-[var(--off-white)]">
            <CopyrightYear />
          </p>
        </nav>
      </div>
    </footer>
  );
}
