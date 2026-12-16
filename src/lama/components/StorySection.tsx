import { GarmentPlate } from "@/components/GarmentPlate";
import { SovloMonogram, SovloWordmark } from "@/components/SovloBrand";

export function StorySection() {
  return (
    <section
      id="cerita"
      data-surface="dark"
      aria-labelledby="cerita-heading"
      className="bg-[var(--espresso)] text-[var(--off-white)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[440px] lg:min-h-[500px]">
        {/* Left editorial copy aligned with container left edge */}
        <div className="flex flex-col items-start justify-center text-left py-14 px-4 md:px-8 lg:pl-[max(32px,calc((100vw-1280px)/2+32px))] lg:pr-14">
          <span className="text-[13px] tracking-[0.08em] text-[var(--off-white)]/85">
            Cerita SOVLO
          </span>

          <h2
            id="cerita-heading"
            className="mt-3 font-[var(--font-display)] text-[34px] lg:text-[48px] font-medium leading-[1.08] text-[var(--off-white)]"
          >
            Tenang, tetapi tetap terasa hadir
          </h2>

          <p className="mt-5 max-w-[46ch] text-[16px] lg:text-[17px] leading-[1.65] text-[var(--off-white)]/90">
            SOVLO dibuat untuk orang yang tidak perlu berpakaian mencolok agar diperhatikan. Kami berfokus pada bentuk yang esensial, warna yang mudah dipadukan, dan detail kecil yang baru terlihat saat didekati.
          </p>

          <a
            href="#koleksi"
            className="sovlo-btn-text mt-7 inline-block bg-[var(--charcoal)] text-[var(--off-white)] px-7 py-3 rounded-[var(--radius)] hover:bg-[var(--navy)] transition-colors"
          >
            Lihat koleksi
          </a>
        </div>

        {/* Right full-bleed Charcoal editorial panel flush to right viewport edge */}
        <div className="relative bg-[var(--charcoal)] min-h-[320px] lg:min-h-full flex flex-col justify-between p-8 lg:p-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 text-[var(--off-white)] pointer-events-none"
          >
            <GarmentPlate variant="fabric" className="w-full h-full" />
          </div>

          {/* Architectural corner crop ticks */}
          <span
            aria-hidden="true"
            className="absolute top-6 left-6 h-4 w-4 border-t border-l border-[var(--taupe)]/40"
          />
          <span
            aria-hidden="true"
            className="absolute top-6 right-6 h-4 w-4 border-t border-r border-[var(--taupe)]/40"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-6 right-6 h-4 w-4 border-b border-r border-[var(--taupe)]/40"
          />

          <div className="relative z-10 flex items-center justify-between text-[12px] tracking-[0.06em] text-[var(--off-white)]/75">
            <span>Monogram tonal</span>
            <span>01 / 2026</span>
          </div>

          <div className="relative z-10 my-8 self-center">
            <SovloMonogram
              variant="light"
              tonal
              decorative
              className="w-44 lg:w-56"
            />
          </div>

          <div className="relative z-10">
            <SovloWordmark
              variant="light"
              decorative
              className="w-24"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
