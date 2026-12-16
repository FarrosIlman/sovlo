"use client";

import { useEffect, useState } from "react";
import { SovloWordmark } from "@/components/SovloBrand";
import { buildWhatsAppUrl } from "@/data/sovlo";

const NAV_LINKS = [
  { href: "#koleksi", label: "Koleksi" },
  { href: "#material", label: "Material" },
  { href: "#cerita", label: "Cerita" },
];

export function Navbar() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const waMain = buildWhatsAppUrl("Halo SOVLO, saya ingin bertanya mengenai koleksi.");
  const waSize = buildWhatsAppUrl("Halo SOVLO, saya ingin melihat panduan ukuran.");
  const waShipping = buildWhatsAppUrl("Halo SOVLO, saya ingin menanyakan info pengiriman.");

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
        <div className="sovlo-container flex h-8 items-center justify-between">
          <span className="text-[var(--off-white)]">
            Essential Forms, Quiet Presence.
          </span>
          <div className="hidden sm:flex items-center gap-[var(--space-2)]">
            <a
              href={waSize}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--off-white)] underline underline-offset-4"
            >
              Panduan ukuran
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-[var(--taupe)]" />
            <a
              href={waShipping}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--off-white)] underline underline-offset-4"
            >
              Pengiriman
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-[var(--taupe)]" />
            <a
              href={waMain}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--off-white)] underline underline-offset-4"
            >
              WhatsApp
            </a>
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
              aria-label="Navigasi utama"
              className="hidden md:flex items-center gap-[var(--space-3)]"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium tracking-[0.06em] text-[var(--navy)] underline underline-offset-4 decoration-transparent hover:decoration-[var(--navy)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-panel"
              className="md:hidden sovlo-btn-text text-[var(--charcoal)] py-2 px-1"
            >
              Menu
            </button>
          </div>

          <div className="flex items-center justify-center">
            <a
              href="#hero"
              aria-label="SOVLO — Kembali ke atas"
              className="py-1"
            >
              <SovloWordmark
                variant="dark"
                priority
                className="w-[110px] md:w-[132px]"
              />
            </a>
          </div>

          <div className="flex items-center justify-end gap-[var(--space-3)]">
            <a
              href="#daftar-kabar"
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
              <span>Daftar kabar</span>
            </a>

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
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-0 z-50 bg-[var(--off-white)] flex flex-col justify-between p-[var(--space-2)] md:hidden"
          >
            <div className="flex items-center justify-between py-2 border-b border-[var(--taupe)]">
              <SovloWordmark variant="dark" className="w-[116px]" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="sovlo-btn-text text-[var(--charcoal)] py-2 px-1"
              >
                Tutup
              </button>
            </div>

            <nav
              aria-label="Navigasi mobile"
              className="flex flex-col gap-[var(--space-3)] my-auto"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="sovlo-section-title text-[var(--charcoal)] text-left"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#daftar-kabar"
                onClick={() => setMenuOpen(false)}
                className="sovlo-section-title text-[var(--charcoal)] text-left"
              >
                Daftar kabar
              </a>
            </nav>

            <p className="text-[14px] text-[var(--charcoal)]">
              Essential Forms, Quiet Presence.
            </p>
          </div>
        )}
      </header>
    </>
  );
}
