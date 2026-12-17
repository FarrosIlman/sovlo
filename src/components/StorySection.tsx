"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IMAGES } from "@/data/images";

export function StorySection() {
  const { t } = useLanguage();

  return (
    <section id="cerita" aria-labelledby="cerita-heading" className="group overflow-hidden bg-[#CFCECA]">
      <div className="sovlo-container grid items-end gap-6 md:grid-cols-2">
        <div className="self-center pt-12 md:py-16">
          <p className="sovlo-caps">{t.story.eyebrow}</p>
          <h2 id="cerita-heading" className="my-3 font-[family-name:var(--font-display)] text-[52px] font-semibold uppercase leading-[0.95] lg:text-[72px]">
            {t.story.line1}<br />{t.story.line2}
          </h2>
          <p className="max-w-[36ch]">{t.story.body}</p>
          <a href="#koleksi" className="sovlo-btn mt-6">{t.story.cta}</a>
        </div>
        <div className="flex h-[380px] items-end justify-center overflow-hidden md:h-[460px]">
          <img
            src={IMAGES.banner}
            alt={t.story.imgAlt}
            width={678}
            height={1034}
            loading="eager"
            decoding="async"
            className="h-full w-auto object-contain object-bottom grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
          />
        </div>
      </div>
    </section>
  );
}
