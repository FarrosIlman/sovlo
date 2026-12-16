import { IMAGES } from "@/data/images";

export function StorySection() {
  return (
    <section id="cerita" aria-labelledby="cerita-heading" className="group overflow-hidden bg-[#CFCECA]">
      <div className="sovlo-container grid items-end gap-6 md:grid-cols-2">
        <div className="self-center pt-12 md:py-16">
          <p className="sovlo-caps">Cerita SOVLO</p>
          <h2 id="cerita-heading" className="my-3 font-[family-name:var(--font-display)] text-[52px] font-semibold uppercase leading-[0.95] lg:text-[72px]">
            Quiet<br />presence
          </h2>
          <p className="max-w-[36ch]">Tenang, tetapi tetap terasa hadir. Bentuk esensial, warna yang mudah dipadukan, dan detail yang baru terlihat saat didekati.</p>
          <a href="#koleksi" className="sovlo-btn mt-6">Jelajahi koleksi</a>
        </div>
        <div className="flex h-[380px] items-end justify-center overflow-hidden md:h-[460px]">
          <img src={IMAGES.banner} alt="Model SOVLO" width={678} height={1034} loading="eager" decoding="async" className="h-full w-auto object-contain object-bottom grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:transition-none" />
        </div>
      </div>
    </section>
  );
}
