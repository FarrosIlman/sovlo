"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { buildWhatsAppUrl } from "@/data/sovlo";

export function PolicyView() {
  const { t } = useLanguage();
  const waHref = buildWhatsAppUrl(t.policy.waPolicyHelp);

  return (
    <main className="bg-[var(--off-white)] text-[var(--charcoal)] py-12 lg:py-20">
      <div className="sovlo-container max-w-[920px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.08em] text-[var(--charcoal)]/70"
        >
          <Link
            href="/"
            className="hover:text-[var(--charcoal)] hover:underline underline-offset-4"
          >
            {t.productDetail.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--charcoal)]">
            {t.policy.breadcrumbCurrent}
          </span>
        </nav>

        <header className="border-b border-[var(--taupe)]/35 pb-8 lg:pb-10 text-left">
          <h1 className="sovlo-section-title uppercase text-[var(--charcoal)]">
            {t.policy.heading}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-[var(--charcoal)]/85 sm:text-[16px]">
            {t.policy.intro}
          </p>
        </header>

        {/* Pengiriman */}
        <section
          id="pengiriman"
          aria-labelledby="pengiriman-heading"
          className="scroll-mt-24 border-b border-[var(--taupe)]/35 py-10 lg:py-12 text-left"
        >
          <p className="sovlo-caps text-[var(--charcoal)]/75">
            {t.policy.shipping.eyebrow}
          </p>
          <h2
            id="pengiriman-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-[24px] font-medium text-[var(--charcoal)] lg:text-[28px]"
          >
            {t.policy.shipping.title}
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-[var(--charcoal)]">
            {t.policy.shipping.summary}
          </p>
          <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[var(--charcoal)]/85">
            {t.policy.shipping.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Penukaran Ukuran */}
        <section
          id="penukaran"
          aria-labelledby="penukaran-heading"
          className="scroll-mt-24 border-b border-[var(--taupe)]/35 py-10 lg:py-12 text-left"
        >
          <p className="sovlo-caps text-[var(--charcoal)]/75">
            {t.policy.exchange.eyebrow}
          </p>
          <h2
            id="penukaran-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-[24px] font-medium text-[var(--charcoal)] lg:text-[28px]"
          >
            {t.policy.exchange.title}
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-[var(--charcoal)]">
            {t.policy.exchange.summary}
          </p>
          <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[var(--charcoal)]/85">
            {t.policy.exchange.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Bantuan WhatsApp */}
        <section className="pt-10 lg:pt-12 text-left">
          <h2 className="font-[family-name:var(--font-display)] text-[20px] font-medium text-[var(--charcoal)]">
            {t.policy.helpHeading}
          </h2>
          <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.65] text-[var(--charcoal)]/85">
            {t.policy.helpBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sovlo-btn"
            >
              {t.policy.helpCta}
            </a>
            <Link href="/#panduan-ukuran" className="sovlo-link text-[var(--navy)]">
              {t.collection.sizeGuideLink}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
