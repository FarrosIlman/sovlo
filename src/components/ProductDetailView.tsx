"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { buildProductOrderMessage } from "@/data/i18n";
import {
  AVAILABLE_SIZES,
  PRODUCTS,
  SIZE_GUIDE_BOTTOMS,
  SIZE_GUIDE_TOPS,
  buildWhatsAppUrl,
  type ProductItem,
} from "@/data/sovlo";
import { IMAGES } from "@/data/images";

interface ProductDetailViewProps {
  product: ProductItem;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { locale, t } = useLanguage();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes[1] ?? product.availableSizes[0] ?? "M"
  );

  const localized = t.collection.products[product.id];
  const name = localized?.name ?? product.name;
  const color = localized?.color ?? product.color;
  const description = localized?.description ?? product.description;
  const imageAlt = localized?.imageAlt ?? product.imageAlt;
  const fabricNote = localized?.fabricNote ?? "";
  const fitNote = localized?.fitNote ?? "";
  const details = localized?.details ?? [];

  const priceLabel =
    product.price && product.price !== "[isi harga]"
      ? product.price
      : t.collection.priceFallback;

  const statusLabel = t.productDetail.statusLabels[product.availability];
  const ctaLabel = t.productDetail.ctaLabels[product.availability];

  const waText = buildProductOrderMessage(
    locale,
    name,
    color,
    selectedSize
  );
  const waHref = buildWhatsAppUrl(waText);

  const galleryImages =
    product.gallery.length > 0 ? product.gallery : [IMAGES.products[product.id]];
  const mainImageSrc = galleryImages[activeImageIdx] ?? galleryImages[0];

  const relatedProducts = PRODUCTS.filter((item) => item.id !== product.id);
  const hasMarketplace =
    Boolean(product.marketplace?.shopee) ||
    Boolean(product.marketplace?.tokopedia);

  return (
    <main className="bg-[var(--off-white)] text-[var(--charcoal)] py-8 lg:py-14">
      <div className="sovlo-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.08em] text-[var(--charcoal)]/70"
        >
          <Link href="/" className="hover:text-[var(--charcoal)] hover:underline underline-offset-4">
            {t.productDetail.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/#koleksi"
            className="hover:text-[var(--charcoal)] hover:underline underline-offset-4"
          >
            {t.productDetail.breadcrumbCollection}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--charcoal)]">{name}</span>
        </nav>

        {/* Main 2-column detail layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--stone)]">
              <img
                src={mainImageSrc}
                alt={imageAlt}
                width={864}
                height={1152}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
                {galleryImages.map((src, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`${name} — view ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`aspect-[4/5] cursor-pointer overflow-hidden border bg-[var(--stone)] transition-opacity ${
                        isActive
                          ? "border-[var(--charcoal)] opacity-100"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        width={216}
                        height={288}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Sticky Editorial Product Info */}
          <div className="lg:sticky lg:top-24 lg:col-span-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--charcoal)]/75">
                {color}
              </span>
              <span className="border border-[var(--taupe)]/50 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--charcoal)]">
                {statusLabel}
              </span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[28px] font-medium leading-[1.15] text-[var(--charcoal)] lg:text-[36px]">
              {name}
            </h1>

            <p className="mt-3 text-[16px] font-medium text-[var(--charcoal)]">
              {priceLabel}
            </p>

            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--charcoal)]/85">
              {description}
            </p>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[13px] font-medium text-[var(--charcoal)]">
                  {t.collection.sizeLabel}
                </span>
                <Link href="/#panduan-ukuran" className="sovlo-link text-[var(--navy)]">
                  {t.collection.sizeGuideLink}
                </Link>
              </div>

              <div
                role="group"
                aria-label={t.collection.sizeLabel}
                className="mt-3 grid grid-cols-4 gap-2"
              >
                {AVAILABLE_SIZES.map((size) => {
                  const isAvailable = product.availableSizes.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`h-11 rounded-none border text-[13px] font-medium transition-colors ${
                        !isAvailable
                          ? "cursor-not-allowed border-[var(--taupe)]/30 text-[var(--charcoal)]/35 line-through"
                          : isSelected
                          ? "cursor-pointer border-[var(--charcoal)] bg-[var(--charcoal)] text-[var(--off-white)]"
                          : "cursor-pointer border-[var(--charcoal)]/25 bg-transparent text-[var(--charcoal)] hover:border-[var(--charcoal)]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[13px] text-[var(--charcoal)]/75">
                {t.sizeGuide.modelReference}
              </p>

              {product.availability === "sold_out" ? (
                <Link href="/#daftar-kabar" className="sovlo-btn mt-5 w-full text-center">
                  {ctaLabel}
                </Link>
              ) : (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sovlo-btn mt-5 w-full text-center"
                >
                  {ctaLabel} ({selectedSize})
                </a>
              )}

              {hasMarketplace && (
                <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-[var(--charcoal)]">
                  <span className="text-[var(--charcoal)]/75">
                    {t.productDetail.marketplaceLabel}:
                  </span>
                  {product.marketplace?.shopee && (
                    <a
                      href={product.marketplace.shopee}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sovlo-link text-[var(--navy)]"
                    >
                      Shopee
                    </a>
                  )}
                  {product.marketplace?.tokopedia && (
                    <a
                      href={product.marketplace.tokopedia}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sovlo-link text-[var(--navy)]"
                    >
                      Tokopedia
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Editorial Accordion Details */}
            <div className="mt-8 border-t border-[var(--taupe)]/35">
              {/* 1. Materials & Details */}
              <details open className="border-b border-[var(--taupe)]/35 py-4">
                <summary className="cursor-pointer list-none text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--charcoal)] flex items-center justify-between">
                  <span>{t.productDetail.fabricHeading}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[var(--charcoal)]/85">
                  <p>{fabricNote}</p>
                  <p>{fitNote}</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </details>

              {/* 2. Fabric Care */}
              <details className="border-b border-[var(--taupe)]/35 py-4">
                <summary className="cursor-pointer list-none text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--charcoal)] flex items-center justify-between">
                  <span>{t.productDetail.careHeading}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <ul className="mt-3 list-disc pl-4 space-y-1.5 text-[14px] leading-[1.6] text-[var(--charcoal)]/85">
                  {t.productDetail.careInstructions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </details>

              {/* 3. Category-specific Size Chart */}
              <details className="border-b border-[var(--taupe)]/35 py-4">
                <summary className="cursor-pointer list-none text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--charcoal)] flex items-center justify-between">
                  <span>{t.productDetail.sizeChartHeading}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div className="mt-3 overflow-x-auto">
                  <p className="mb-3 text-[13px] text-[var(--charcoal)]/75">
                    {t.sizeGuide.modelReference}
                  </p>
                  {product.category === "top" ? (
                    <table className="w-full border-collapse text-left tabular-nums text-[13px] text-[var(--charcoal)]">
                      <thead>
                        <tr className="border-b border-[var(--taupe)]/40 text-[12px] text-[var(--charcoal)]/75">
                          {t.sizeGuide.topsHeaders.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="whitespace-nowrap py-2 pr-3 last:pr-0 font-medium"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_GUIDE_TOPS.map((row) => (
                          <tr key={row.size} className="border-b border-[var(--taupe)]/30">
                            <th scope="row" className="whitespace-nowrap py-2 pr-3 font-medium">
                              {row.size}
                            </th>
                            <td className="whitespace-nowrap py-2 pr-3">{row.chest}</td>
                            <td className="whitespace-nowrap py-2 pr-3">{row.length}</td>
                            <td className="whitespace-nowrap py-2 pr-3">{row.shoulder}</td>
                            <td className="whitespace-nowrap py-2 pr-0">{row.sleeve}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full border-collapse text-left tabular-nums text-[13px] text-[var(--charcoal)]">
                      <thead>
                        <tr className="border-b border-[var(--taupe)]/40 text-[12px] text-[var(--charcoal)]/75">
                          {t.sizeGuide.bottomsHeaders.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="whitespace-nowrap py-2 pr-3 last:pr-0 font-medium"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_GUIDE_BOTTOMS.map((row) => (
                          <tr key={row.size} className="border-b border-[var(--taupe)]/30">
                            <th scope="row" className="whitespace-nowrap py-2 pr-3 font-medium">
                              {row.size}{" "}
                              <span className="font-normal text-[var(--charcoal)]/65">
                                ({row.inch})
                              </span>
                            </th>
                            <td className="whitespace-nowrap py-2 pr-3">{row.waist}</td>
                            <td className="whitespace-nowrap py-2 pr-3">{row.thigh}</td>
                            <td className="whitespace-nowrap py-2 pr-3">{row.length}</td>
                            <td className="whitespace-nowrap py-2 pr-0">{row.hem}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </details>

              {/* 4. Shipping & Exchange Policy Summary */}
              <details className="border-b border-[var(--taupe)]/35 py-4">
                <summary className="cursor-pointer list-none text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--charcoal)] flex items-center justify-between">
                  <span>{t.productDetail.shippingHeading}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[var(--charcoal)]/85">
                  <p>{t.policy.shipping.summary}</p>
                  <p>{t.policy.exchange.summary}</p>
                  <p>
                    <Link
                      href="/kebijakan"
                      className="sovlo-link inline-block pt-1 text-[var(--navy)]"
                    >
                      {t.productDetail.policyLinkLabel} &rarr;
                    </Link>
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Related Products: Complete the Look */}
        <section
          aria-labelledby="related-heading"
          className="mt-16 border-t border-[var(--taupe)]/30 pt-12 lg:mt-24 lg:pt-16"
        >
          <h2 id="related-heading" className="sovlo-section-title uppercase">
            {t.productDetail.relatedHeading}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3">
            {relatedProducts.map((item) => {
              const rel = t.collection.products[item.id];
              const relName = rel?.name ?? item.name;
              const relColor = rel?.color ?? item.color;
              const relAlt = rel?.imageAlt ?? item.imageAlt;
              const relPrice =
                item.price && item.price !== "[isi harga]"
                  ? item.price
                  : t.collection.priceFallback;

              return (
                <Link
                  key={item.id}
                  href={`/koleksi/${item.slug}`}
                  className="group flex h-full flex-col text-left"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--stone)]">
                    <img
                      src={IMAGES.products[item.id]}
                      alt={relAlt}
                      width={864}
                      height={1152}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top grayscale transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-3">
                    <h3 className="text-[14px] font-medium leading-[1.35] text-[var(--charcoal)] sm:text-[15px]">
                      {relName}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[var(--charcoal)]/75 sm:text-[14px]">
                      {relColor}, {relPrice}
                    </p>
                    <span className="sovlo-link mt-auto inline-block pt-2.5 text-[var(--navy)]">
                      {t.collection.viewDetailsLink}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
