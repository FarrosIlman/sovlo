import { GarmentPlate } from "@/components/GarmentPlate";
import { SovloMonogram, SovloWordmark } from "@/components/SovloBrand";
import { buildWhatsAppUrl } from "@/data/sovlo";

export function HeroSection() {
  const waHref = buildWhatsAppUrl(
    "Halo SOVLO, saya ingin bertanya tentang koleksi casual-formal."
  );

  return (
    <section
      id="hero"
      className="hero-fade bg-[var(--off-white)] text-[var(--charcoal)]"
    >
      <div className="sovlo-container">
        {/* Desktop GAZU-style centered overlap editorial stage */}
        <div className="hidden lg:block relative h-[640px] xl:h-[680px] overflow-hidden">
          {/* Layer 0: Dead-center monumental SOVLO wordmark */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
          >
            <SovloWordmark
              variant="dark"
              decorative
              priority
              className="w-[90%] max-w-[1120px]"
            />
          </div>

          {/* Layer 1: Dead-center vertical lookbook monolith overlapping the center of S O V L O */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div
              role="img"
              aria-label="Model memakai kemeja Off-White dan celana Charcoal"
              className="pointer-events-auto relative w-[270px] xl:w-[300px] aspect-[3/4] bg-[var(--charcoal)] text-[var(--off-white)] p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[var(--off-white)]/70">
                <span>hero.jpg</span>
                <span>01</span>
              </div>

              <div className="relative flex-1 flex items-center justify-center my-2">
                <GarmentPlate
                  variant="hero"
                  className="w-full h-full text-[var(--off-white)]"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <SovloMonogram
                    variant="light"
                    tonal
                    decorative
                    className="w-16"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--taupe)]/40 text-[12px] text-[var(--off-white)]/85">
                Off-White &amp; Charcoal
              </div>
            </div>
          </div>

          {/* Layer 2a: Top-left compact GAZU-style editorial lockup */}
          <div className="absolute top-10 left-0 z-20 max-w-[230px] text-left">
            <h1 className="font-[var(--font-display)] text-[16px] font-medium leading-[1.45] tracking-[0.08em] text-[var(--charcoal)]">
              Essential Forms,
              <br />
              Quiet Presence.
            </h1>
            <span
              aria-hidden="true"
              className="mt-3 block h-px w-10 bg-[var(--taupe)]"
            />
            <p className="mt-3 text-[13px] leading-[1.6] text-[var(--charcoal)]">
              Pakaian casual-formal dengan potongan bersih, untuk dipakai dari ruang rapat sampai makan malam.
            </p>
          </div>

          {/* Layer 2b: Bottom-left CTAs */}
          <div className="absolute bottom-10 left-0 z-20 flex items-center gap-5">
            <a
              href="#koleksi"
              className="sovlo-btn-text inline-block bg-[var(--charcoal)] text-[var(--off-white)] px-7 py-3 rounded-[var(--radius)] hover:bg-[var(--espresso)] transition-colors"
            >
              Lihat koleksi
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sovlo-btn-text text-[var(--navy)] underline underline-offset-4"
            >
              Pesan lewat WhatsApp
            </a>
          </div>

          {/* Layer 2c: Bottom-right collection caption + official SO monogram */}
          <div className="absolute bottom-10 right-0 z-20 flex items-end gap-3 text-left">
            <div className="flex flex-col items-start">
              <span className="text-[12px] font-medium leading-[1.5] tracking-[0.04em] text-[var(--charcoal)]">
                Koleksi
                <br />
                Pertama
                <br />
                2026
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block h-px w-10 bg-[var(--taupe)]"
              />
            </div>
            <SovloMonogram variant="dark" decorative className="w-8" />
          </div>
        </div>

        {/* Mobile & Tablet clean non-overlapping vertical stack */}
        <div className="lg:hidden flex flex-col items-start text-left gap-[var(--space-2)] py-[var(--space-3)]">
          <div className="max-w-[34ch]">
            <h1 className="font-[var(--font-display)] text-[28px] sm:text-[34px] font-medium leading-[1.2] text-[var(--charcoal)]">
              Essential Forms, Quiet Presence.
            </h1>
            <span
              aria-hidden="true"
              className="mt-3 block h-px w-12 bg-[var(--taupe)]"
            />
            <p className="mt-3 text-[15px] leading-[1.6] text-[var(--charcoal)]">
              Pakaian casual-formal dengan potongan bersih, untuk dipakai dari ruang rapat sampai makan malam.
            </p>
          </div>

          <div className="relative w-full py-6 flex items-center justify-center overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
            >
              <SovloWordmark
                variant="dark"
                decorative
                priority
                className="w-full"
              />
            </div>

            <div
              role="img"
              aria-label="Model memakai kemeja Off-White dan celana Charcoal"
              className="relative z-10 w-[210px] sm:w-[240px] aspect-[3/4] bg-[var(--charcoal)] text-[var(--off-white)] p-4 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] text-[var(--off-white)]/70">
                <span>hero.jpg</span>
                <span>01</span>
              </div>

              <div className="relative flex-1 flex items-center justify-center my-1">
                <GarmentPlate
                  variant="hero"
                  className="w-full h-full text-[var(--off-white)]"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <SovloMonogram
                    variant="light"
                    tonal
                    decorative
                    className="w-12"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--taupe)]/40 text-[11px] text-[var(--off-white)]/85">
                Off-White &amp; Charcoal
              </div>
            </div>
          </div>

          <div className="w-full flex flex-wrap items-center justify-between gap-[var(--space-2)] pt-[var(--space-1)]">
            <div className="flex flex-wrap items-center gap-[var(--space-3)]">
              <a
                href="#koleksi"
                className="sovlo-btn-text inline-block bg-[var(--charcoal)] text-[var(--off-white)] px-7 py-3 rounded-[var(--radius)] hover:bg-[var(--espresso)] transition-colors"
              >
                Lihat koleksi
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sovlo-btn-text text-[var(--navy)] underline underline-offset-4"
              >
                Pesan lewat WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-[var(--charcoal)]">
                Koleksi pertama · 2026
              </span>
              <SovloMonogram variant="dark" decorative className="w-7" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
