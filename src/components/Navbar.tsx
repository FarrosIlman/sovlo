"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SovloWordmark } from "@/components/SovloBrand";
import type { Locale } from "@/data/i18n";
import { buildWhatsAppUrl } from "@/data/sovlo";

function LanguageSwitcher({
  locale,
  onChange,
  ariaLabel,
  darkSurface = false,
}: {
  locale: Locale;
  onChange: (next: Locale) => void;
  ariaLabel: string;
  darkSurface?: boolean;
}) {
  const activeClass = darkSurface
    ? "text-[var(--off-white)] underline underline-offset-4"
    : "text-[var(--charcoal)] underline underline-offset-4";
  const idleClass = darkSurface
    ? "text-[var(--off-white)]/60 hover:text-[var(--off-white)]"
    : "text-[var(--charcoal)]/60 hover:text-[var(--charcoal)]";

  return (
    <div role="group" aria-label={ariaLabel} className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange("id")}
        aria-pressed={locale === "id"}
        className={`cursor-pointer text-[11px] font-medium tracking-[0.06em] ${
          locale === "id" ? activeClass : idleClass
        }`}
      >
        ID
      </button>
      <span aria-hidden="true" className="h-2.5 w-px bg-[var(--taupe)]" />
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={locale === "en"}
        className={`cursor-pointer text-[11px] font-medium tracking-[0.06em] ${
          locale === "en" ? activeClass : idleClass
        }`}
      >
        EN
      </button>
    </div>
  );
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/#koleksi", label: t.nav.links.collection },
    { href: "/#material", label: t.nav.links.material },
    { href: "/#cerita", label: t.nav.links.story },
  ];

  const waMain = buildWhatsAppUrl(t.nav.waMessages.main);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div
        data-surface="dark"
        className="bg-[var(--charcoal)] text-[var(--off-white)] text-[11px] tracking-[0.06em]"
      >
        <div className="sovlo-container flex h-8 items-center justify-between gap-2">
          <span className="text-[var(--off-white)]">
            Essential Forms, Quiet Presence.
          </span>
          <div className="flex items-center gap-[var(--space-2)]">
            <div className="hidden sm:flex items-center gap-[var(--space-2)]">
              <Link
                href="/#panduan-ukuran"
                className="text-[var(--off-white)] underline underline-offset-4"
              >
                {t.nav.topLinks.sizeGuide}
              </Link>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--taupe)]" />
              <Link
                href="/kebijakan#pengiriman"
                className="text-[var(--off-white)] underline underline-offset-4"
              >
                {t.nav.topLinks.shipping}
              </Link>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--taupe)]" />
              <a
                href={waMain}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--off-white)] underline underline-offset-4"
              >
                {t.nav.topLinks.whatsapp}
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--taupe)]" />
            </div>

            <LanguageSwitcher
              locale={locale}
              onChange={setLocale}
              ariaLabel={t.nav.ariaLanguageGroup}
              darkSurface
            />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-[var(--off-white)] ${
          hasScrolled
            ? "border-b border-[var(--taupe)]"
            : "border-b border-transparent"
        }`}
      >
        <div className="sovlo-container grid h-[68px] grid-cols-3 items-center">
          <div className="flex items-center justify-start">
            <nav
              aria-label={t.nav.ariaMainNav}
              className="hidden md:flex items-center gap-[var(--space-3)]"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium tracking-[0.06em] text-[var(--navy)] underline underline-offset-4 decoration-transparent hover:decoration-[var(--navy)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-panel"
              className="md:hidden sovlo-btn-text text-[var(--charcoal)] py-2 px-1"
            >
              {t.nav.menuButton}
            </button>
          </div>

          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label={t.nav.ariaTopLogo}
              className="py-1"
            >
              <SovloWordmark
                variant="dark"
                priority
                className="w-[110px] md:w-[132px]"
              />
            </Link>
          </div>

          <div className="flex items-center justify-end gap-[var(--space-3)]">
            <Link
              href="/#daftar-kabar"
              className="hidden md:inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[var(--navy)] underline underline-offset-4 decoration-transparent hover:decoration-[var(--navy)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className="w-4 h-4"
              >
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <span>{t.nav.links.updates}</span>
            </Link>

            <a
              href={waMain}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[var(--navy)] underline underline-offset-4 decoration-transparent hover:decoration-[var(--navy)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className="w-4 h-4"
              >
                <path d="M6 7h12l1 12H5L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              <span>{t.nav.topLinks.whatsapp}</span>
            </a>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.ariaMobileDialog}
            className="fixed inset-0 z-50 bg-[var(--off-white)] flex flex-col justify-between p-[var(--space-2)] md:hidden"
          >
            <div className="flex items-center justify-between py-2 border-b border-[var(--taupe)]">
              <SovloWordmark variant="dark" className="w-[116px]" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="sovlo-btn-text text-[var(--charcoal)] py-2 px-1"
              >
                {t.nav.closeButton}
              </button>
            </div>

            <nav
              aria-label={t.nav.ariaMobileNav}
              className="flex flex-col gap-[var(--space-3)] my-auto"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="sovlo-section-title text-[var(--charcoal)] text-left"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#panduan-ukuran"
                onClick={() => setMenuOpen(false)}
                className="sovlo-section-title text-[var(--charcoal)] text-left"
              >
                {t.nav.topLinks.sizeGuide}
              </Link>
              <Link
                href="/kebijakan"
                onClick={() => setMenuOpen(false)}
                className="sovlo-section-title text-[var(--charcoal)] text-left"
              >
                {t.policy.breadcrumbCurrent}
              </Link>
              <Link
                href="/#daftar-kabar"
                onClick={() => setMenuOpen(false)}
                className="sovlo-section-title text-[var(--charcoal)] text-left"
              >
                {t.nav.links.updates}
              </Link>
            </nav>

            <div className="flex items-center justify-between">
              <p className="text-[14px] text-[var(--charcoal)]">
                Essential Forms, Quiet Presence.
              </p>
              <LanguageSwitcher
                locale={locale}
                onChange={setLocale}
                ariaLabel={t.nav.ariaLanguageGroup}
              />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
