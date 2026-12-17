"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IMAGES } from "@/data/images";
import { AVAILABLE_SIZES, PRODUCTS, buildWhatsAppUrl } from "@/data/sovlo";

const wa = (text: string) => buildWhatsAppUrl(text);

export function CollectionSection() {
  const { locale, t } = useLanguage();
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");

  const activeProduct = PRODUCTS.find((item) => item.id === activeProductId) ?? null;

  const openModal = (productId: string) => {
    setActiveProductId(productId);
    setSelectedSize("M");
  };

  const closeModal = () => {
    setActiveProductId(null);
  };

  useEffect(() => {
    if (!activeProduct) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProductId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProduct]);

  const activeLocalized = activeProduct
    ? t.collection.products[activeProduct.id]
    : undefined;
  const activeName = activeLocalized?.name ?? activeProduct?.name ?? "";
  const activeColor = activeLocalized?.color ?? activeProduct?.color ?? "";
  const activeDesc = activeLocalized?.description ?? activeProduct?.description ?? "";
  const activeAlt = activeLocalized?.imageAlt ?? activeProduct?.imageAlt ?? "";
  const activePrice =
    activeProduct && activeProduct.price && activeProduct.price !== "[isi harga]"
      ? activeProduct.price
      : t.collection.priceFallback;
  const activeBaseWa =
    activeLocalized?.waMessage ??
    (locale === "en"
      ? `Hello SOVLO, I would like to order ${activeName} (${activeColor}).`
      : `Halo SOVLO, saya ingin memesan ${activeName} (${activeColor}).`);
  const activeWaText =
    activeBaseWa.replace(/\.$/, "") +
    ` ${t.collection.sizeConnector} ${selectedSize}.`;

  return (
    <section id="koleksi" aria-labelledby="koleksi-heading" className="py-12 lg:py-20">
      <div className="sovlo-container">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="koleksi-heading" className="sovlo-section-title uppercase">
            {t.collection.heading}
          </h2>
          <a
            href={wa(t.collection.waCatalog)}
            target="_blank"
            rel="noopener noreferrer"
            className="sovlo-link whitespace-nowrap"
          >
            {t.collection.viewAll}
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
          {PRODUCTS.map((p) => {
            const localized = t.collection.products[p.id];
            const name = localized?.name ?? p.name;
            const color = localized?.color ?? p.color;
            const imageAlt = localized?.imageAlt ?? p.imageAlt;
            const priceLabel =
              p.price && p.price !== "[isi harga]" ? p.price : t.collection.priceFallback;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => openModal(p.id)}
                className="group flex h-full w-full cursor-pointer flex-col items-start justify-start text-left"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--stone)]">
                  <img
                    src={IMAGES.products[p.id]}
                    alt={imageAlt}
                    width={864}
                    height={1152}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top grayscale transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex w-full flex-1 flex-col pt-3">
                  <h3 className="text-[14px] font-medium leading-[1.35] text-[var(--charcoal)] sm:text-[15px]">
                    {name}
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[var(--charcoal)]/75 sm:text-[14px]">
                    {color}, {priceLabel}
                  </p>
                  <span className="sovlo-link mt-auto inline-block pt-2.5 text-[var(--navy)]">
                    {t.collection.orderBtn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-order-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--charcoal)]/60 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[86dvh] w-full max-w-[780px] flex-col overflow-hidden bg-[var(--off-white)] text-[var(--charcoal)] md:grid md:max-h-[90dvh] md:grid-cols-2"
          >
            {/* Mobile modal header bar so Close stays always visible */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--taupe)]/30 bg-[var(--off-white)] px-5 py-3 md:hidden">
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--charcoal)]/75">
                {activeColor}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="sovlo-link cursor-pointer text-[var(--charcoal)]"
              >
                {t.collection.closeModal}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto md:contents">
              <div className="h-[220px] w-full shrink-0 bg-[var(--stone)] sm:h-[260px] md:h-auto md:aspect-[4/5]">
                <img
                  src={IMAGES.products[activeProduct.id]}
                  alt={activeAlt}
                  width={864}
                  height={1152}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between p-5 text-left md:p-8">
                <div>
                  <div className="hidden items-center justify-between gap-4 md:flex">
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--charcoal)]/75">
                      {activeColor}
                    </span>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="sovlo-link cursor-pointer text-[var(--charcoal)]"
                    >
                      {t.collection.closeModal}
                    </button>
                  </div>

                  <h3
                    id="quick-order-title"
                    className="font-[family-name:var(--font-display)] text-[22px] font-medium leading-tight text-[var(--charcoal)] md:mt-4 md:text-[30px]"
                  >
                    {activeName}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--charcoal)]/85 md:text-[15px]">
                    {activeDesc}
                  </p>
                  <p className="mt-2.5 text-[14px] font-medium text-[var(--charcoal)] md:mt-3 md:text-[15px]">
                    {activePrice}
                  </p>
                </div>

                <div className="mt-5 md:mt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[13px] font-medium text-[var(--charcoal)]">
                      {t.collection.sizeLabel}
                    </span>
                    <a
                      href="#panduan-ukuran"
                      onClick={closeModal}
                      className="sovlo-link whitespace-nowrap text-[var(--navy)]"
                    >
                      {t.collection.sizeGuideLink}
                    </a>
                  </div>

                  <div
                    role="group"
                    aria-label={t.collection.sizeLabel}
                    className="mt-3 grid grid-cols-4 gap-2"
                  >
                    {AVAILABLE_SIZES.map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={isSelected}
                          className={`h-11 cursor-pointer rounded-none border text-[13px] font-medium transition-colors ${
                            isSelected
                              ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-[var(--off-white)]"
                              : "border-[var(--charcoal)]/25 bg-transparent text-[var(--charcoal)] hover:border-[var(--charcoal)]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href={wa(activeWaText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sovlo-btn mt-5 w-full text-center"
                  >
                    {t.collection.modalOrderCta} ({selectedSize})
                  </a>

                  <Link
                    href={`/koleksi/${activeProduct.slug}`}
                    onClick={closeModal}
                    className="sovlo-link mt-4 inline-block text-[var(--charcoal)]"
                  >
                    {t.collection.viewDetailsLink} &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
