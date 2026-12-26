"use client";

import { useLanguage } from "@/components/LanguageProvider";
import {
  SIZE_GUIDE_BOTTOMS,
  SIZE_GUIDE_TOPS,
  buildWhatsAppUrl,
} from "@/data/sovlo";

export function SizeGuideSection() {
  const { t } = useLanguage();
  const waConsult = buildWhatsAppUrl(t.sizeGuide.waConsult);

  return (
    <section
      id="panduan-ukuran"
      aria-labelledby="panduan-ukuran-heading"
      className="bg-[var(--off-white)] text-[var(--charcoal)] border-t border-[var(--taupe)]/30 py-14 lg:py-20"
    >
      <div className="sovlo-container">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="panduan-ukuran-heading"
            className="sovlo-section-title uppercase text-[var(--charcoal)] text-left"
          >
            {t.sizeGuide.heading}
          </h2>
          <p className="text-[14px] text-[var(--charcoal)]">
            {t.sizeGuide.unitNote}
          </p>
        </div>

        <p className="mt-5 border-l-2 border-[var(--taupe)] pl-3 text-[14px] font-medium text-[var(--charcoal)]">
          {t.sizeGuide.modelReference}
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Tabel 1: Atasan */}
          <div>
            <h3 className="text-[16px] font-medium text-[var(--charcoal)]">
              {t.sizeGuide.topsTitle}
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left tabular-nums text-[13px] sm:text-[15px] text-[var(--charcoal)]">
                <thead>
                  <tr className="border-b border-[var(--taupe)]/40 text-[12px] sm:text-[13px] text-[var(--charcoal)]/75">
                    {t.sizeGuide.topsHeaders.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="whitespace-nowrap py-3 pr-3 last:pr-0 sm:pr-4 font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_TOPS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[var(--taupe)]/40"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap py-3 pr-3 sm:pr-4 font-medium"
                      >
                        {row.size}
                      </th>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.chest}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.length}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.shoulder}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-0">
                        {row.sleeve}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabel 2: Bawahan */}
          <div>
            <h3 className="text-[16px] font-medium text-[var(--charcoal)]">
              {t.sizeGuide.bottomsTitle}
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left tabular-nums text-[13px] sm:text-[15px] text-[var(--charcoal)]">
                <thead>
                  <tr className="border-b border-[var(--taupe)]/40 text-[12px] sm:text-[13px] text-[var(--charcoal)]/75">
                    {t.sizeGuide.bottomsHeaders.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="whitespace-nowrap py-3 pr-3 last:pr-0 sm:pr-4 font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_BOTTOMS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[var(--taupe)]/40"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap py-3 pr-3 sm:pr-4 font-medium"
                      >
                        <span>{row.size}</span>
                        <span className="block text-[11px] font-normal text-[var(--charcoal)]/65 sm:inline sm:ml-1.5 sm:text-[13px]">
                          ({row.inch})
                        </span>
                      </th>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.waist}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.thigh}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 sm:pr-4">
                        {row.length}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-0">
                        {row.hem}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 max-w-[65ch] text-[14px] text-[var(--charcoal)]">
          <p>{t.sizeGuide.fitNote}</p>
          <p className="mt-3">
            <a
              href={waConsult}
              target="_blank"
              rel="noopener noreferrer"
              className="sovlo-btn-text text-[var(--navy)] underline underline-offset-4"
            >
              {t.sizeGuide.consultCta}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
