"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IMAGES } from "@/data/images";

export function MaterialSection() {
  const { t } = useLanguage();
  const photos = [IMAGES.bahan, IMAGES.bordir, IMAGES.label];

  return (
    <section id="material" data-surface="dark" aria-label={t.material.ariaLabel} className="bg-[var(--charcoal)] py-8 text-[var(--off-white)]">
      <div className="sovlo-container grid gap-8 md:grid-cols-3">
        {t.material.items.map((point, i) => (
          <article key={point.label} className="group flex items-center gap-5">
            <div className="h-32 w-24 shrink-0 overflow-hidden bg-[var(--stone)]">
              <img
                src={photos[i]}
                alt=""
                width={864}
                height={1152}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top grayscale transition-[filter] duration-500 group-hover:grayscale-0 group-focus-within:grayscale-0 motion-reduce:transition-none"
              />
            </div>
            <div>
              <h2 className="text-[17px] font-medium uppercase tracking-[0.08em]">{point.label}</h2>
              <p className="my-2 text-[13px] leading-relaxed first-letter:uppercase">{point.value}</p>
              <a href="#koleksi" className="sovlo-link">{t.material.cta} &rarr;</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
