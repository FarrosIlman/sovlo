"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IMAGES } from "@/data/images";
import { buildWhatsAppUrl } from "@/data/sovlo";

export function HeroSection() {
  const { t } = useLanguage();
  const wa = buildWhatsAppUrl(t.hero.waMessage);

  return (
    <section id="hero" className="hero-fade overflow-hidden bg-[var(--stone)]">
      <div className="sovlo-container relative h-[560px] md:h-[640px] lg:h-[740px]">
        {/* Huruf raksasa di belakang model */}
        <svg viewBox="0 0 1000 250" aria-hidden="true" className="absolute inset-x-4 top-1/2 w-[calc(100%-2rem)] -translate-y-1/2 fill-[var(--charcoal)]">
          <text x="0" y="240" textLength="1000" lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 335 }}>
            SOVLO
          </text>
        </svg>

        <img
          src={IMAGES.hero}
          alt={t.hero.imgAlt}
          width={367}
          height={1053}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute bottom-0 left-1/2 z-10 h-[78%] w-auto -translate-x-1/2 object-contain grayscale transition-[filter] duration-500 hover:grayscale-0 motion-reduce:transition-none md:h-[96%]"
        />

        <h1 className="sovlo-caps absolute left-4 top-8 z-20 md:left-8 md:top-12">
          {t.hero.line1}<br />{t.hero.line2}<br />{t.hero.line3}
          <span aria-hidden="true" className="mt-2 block h-px w-8 bg-[var(--charcoal)]" />
        </h1>

        <div className="absolute bottom-8 left-4 z-20 flex items-center gap-8 md:left-8 md:bottom-14">
          <a href="#koleksi" className="sovlo-btn">{t.hero.ctaPrimary}</a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="sovlo-link hidden sm:inline">{t.hero.ctaSecondary}</a>
        </div>

        <p className="sovlo-caps absolute bottom-14 right-8 z-20 hidden md:block">
          {t.hero.stampLines[0]}<br />{t.hero.stampLines[1]}<br />{t.hero.stampLines[2]}
          <span aria-hidden="true" className="mt-2 block h-px w-8 bg-[var(--charcoal)]" />
        </p>
      </div>
    </section>
  );
}
