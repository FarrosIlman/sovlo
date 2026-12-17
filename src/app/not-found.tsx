"use client";

import Link from "next/link";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { SovloMonogram } from "@/components/SovloBrand";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center bg-[var(--off-white)] text-[var(--charcoal)] py-[var(--space-5)]">
        <div className="sovlo-container flex flex-col items-start text-left">
          <div className="mb-[var(--space-3)]">
            <SovloMonogram variant="dark" tonal decorative className="w-12" />
          </div>
          <p className="sovlo-caps text-[var(--charcoal)]">{t.notFound.code}</p>
          <h1 className="mt-2 sovlo-section-title uppercase text-[var(--charcoal)]">
            {t.notFound.heading}
          </h1>
          <p className="mt-4 max-w-[48ch] text-[var(--charcoal)]">
            {t.notFound.body}
          </p>
          <Link href="/" className="sovlo-btn mt-8">
            {t.notFound.backCta}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
