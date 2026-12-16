import { GarmentPlate } from "@/components/GarmentPlate";
import { SovloMonogram, SovloWordmark } from "@/components/SovloBrand";
import { MATERIAL_POINTS, buildWhatsAppUrl } from "@/data/sovlo";

export function MaterialSection() {
  const waMaterial = buildWhatsAppUrl(
    "Halo SOVLO, saya ingin menanyakan detail bahan dan gramasi koleksi."
  );

  const [bahanPoint, bordirPoint, labelPoint] = MATERIAL_POINTS;

  return (
    <section
      id="material"
      data-surface="dark"
      aria-labelledby="material-heading"
      className="bg-[var(--charcoal)] text-[var(--off-white)] py-10 lg:py-12"
    >
      <div className="sovlo-container">
        <h2 id="material-heading" className="sr-only">
          Detail yang terlihat dari dekat
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center">
          {/* 1. Bahan */}
          <article className="flex items-center gap-5 text-left">
            <div
              aria-hidden="true"
              className="relative w-24 h-28 shrink-0 overflow-hidden bg-[var(--espresso)] text-[var(--off-white)]"
            >
              <GarmentPlate variant="fabric" className="w-full h-full" />
              <span className="absolute bottom-2 left-2.5 text-[10px] tracking-[0.08em] text-[var(--off-white)]/80">
                01
              </span>
            </div>
            <div className="flex flex-col items-start">
              <h3 className="font-[var(--font-display)] text-[17px] font-medium text-[var(--off-white)]">
                {bahanPoint.label}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-[var(--off-white)]/85">
                {bahanPoint.value}
              </p>
              <a
                href={waMaterial}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 text-[12px] font-medium tracking-[0.04em] text-[var(--off-white)] underline underline-offset-4"
              >
                Tanya detail &rarr;
              </a>
            </div>
          </article>

          {/* 2. Bordir tonal */}
          <article className="flex items-center gap-5 text-left">
            <div
              role="img"
              aria-label="Close-up bordir tonal monogram SOVLO pada ujung manset"
              className="relative w-24 h-28 shrink-0 overflow-hidden bg-[var(--navy)] text-[var(--off-white)]"
            >
              <GarmentPlate variant="fabric" className="w-full h-full" />
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <SovloMonogram
                  variant="light"
                  tonal
                  decorative
                  className="w-11"
                />
              </div>
              <span className="absolute bottom-2 left-2.5 text-[10px] tracking-[0.02em] text-[var(--off-white)]/80">
                detail-bordir.jpg
              </span>
            </div>
            <div className="flex flex-col items-start">
              <h3 className="font-[var(--font-display)] text-[17px] font-medium text-[var(--off-white)]">
                {bordirPoint.label}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-[var(--off-white)]/85">
                {bordirPoint.value}
              </p>
              <a
                href="#koleksi"
                className="mt-2.5 text-[12px] font-medium tracking-[0.04em] text-[var(--off-white)] underline underline-offset-4"
              >
                Lihat koleksi &rarr;
              </a>
            </div>
          </article>

          {/* 3. Label */}
          <article className="flex items-center gap-5 text-left">
            <div
              aria-hidden="true"
              className="relative w-24 h-28 shrink-0 bg-[var(--off-white)] flex items-center justify-center p-2.5"
            >
              <span className="absolute top-2 left-2 h-px w-2 bg-[var(--taupe)]" />
              <span className="absolute top-2 right-2 h-px w-2 bg-[var(--taupe)]" />
              <span className="absolute bottom-2 left-2 h-px w-2 bg-[var(--taupe)]" />
              <span className="absolute bottom-2 right-2 h-px w-2 bg-[var(--taupe)]" />
              <SovloWordmark
                variant="dark"
                decorative
                className="w-full"
              />
            </div>
            <div className="flex flex-col items-start">
              <h3 className="font-[var(--font-display)] text-[17px] font-medium text-[var(--off-white)]">
                {labelPoint.label}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-[var(--off-white)]/85">
                {labelPoint.value}
              </p>
              <a
                href="#koleksi"
                className="mt-2.5 text-[12px] font-medium tracking-[0.04em] text-[var(--off-white)] underline underline-offset-4"
              >
                Lihat koleksi &rarr;
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
