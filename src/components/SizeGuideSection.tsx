import {
  SIZE_GUIDE_BOTTOMS,
  SIZE_GUIDE_TOPS,
  buildWhatsAppUrl,
} from "@/data/sovlo";

export function SizeGuideSection() {
  const waConsult = buildWhatsAppUrl(
    "Halo SOVLO, saya ingin konsultasi ukuran yang paling pas."
  );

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
            Panduan ukuran
          </h2>
          <p className="text-[14px] text-[var(--charcoal)]">
            Semua ukuran dalam sentimeter (cm)
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Tabel 1: Atasan */}
          <div>
            <h3 className="text-[16px] font-medium text-[var(--charcoal)]">
              Atasan (Kemeja, Overshirt, Kaus)
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[15px] text-[var(--charcoal)]">
                <thead>
                  <tr className="border-b border-[var(--taupe)]/40">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Ukuran
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Lebar dada
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Panjang
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Bahu
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Lengan
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_TOPS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[var(--taupe)]/40"
                    >
                      <th scope="row" className="py-3 pr-4 font-medium">
                        {row.size}
                      </th>
                      <td className="py-3 pr-4">{row.chest}</td>
                      <td className="py-3 pr-4">{row.length}</td>
                      <td className="py-3 pr-4">{row.shoulder}</td>
                      <td className="py-3 pr-4">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabel 2: Bawahan */}
          <div>
            <h3 className="text-[16px] font-medium text-[var(--charcoal)]">
              Bawahan (Celana Lurus)
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[15px] text-[var(--charcoal)]">
                <thead>
                  <tr className="border-b border-[var(--taupe)]/40">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Ukuran
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Pinggang
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Paha
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Panjang
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Lebar bawah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_BOTTOMS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[var(--taupe)]/40"
                    >
                      <th scope="row" className="py-3 pr-4 font-medium">
                        {row.size}
                      </th>
                      <td className="py-3 pr-4">{row.waist}</td>
                      <td className="py-3 pr-4">{row.thigh}</td>
                      <td className="py-3 pr-4">{row.length}</td>
                      <td className="py-3 pr-4">{row.hem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 max-w-[65ch] text-[14px] text-[var(--charcoal)]">
          <p>
            Potongan relaxed tailored. Pilih ukuran yang biasa dipakai untuk jatuh santai, atau turun satu ukuran untuk siluet lebih pas. Toleransi ukuran &plusmn;1&ndash;2 cm.
          </p>
          <p className="mt-3">
            <a
              href={waConsult}
              target="_blank"
              rel="noopener noreferrer"
              className="sovlo-btn-text text-[var(--navy)] underline underline-offset-4"
            >
              Konsultasi ukuran lewat WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
