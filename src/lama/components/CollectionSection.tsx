import { GarmentPlate } from "@/components/GarmentPlate";
import { SovloMonogram } from "@/components/SovloBrand";
import { PRODUCTS, buildWhatsAppUrl } from "@/data/sovlo";

export function CollectionSection() {
  const waCatalog = buildWhatsAppUrl(
    "Halo SOVLO, saya ingin melihat katalog lengkap koleksi pertama."
  );

  return (
    <section
      id="koleksi"
      aria-labelledby="koleksi-heading"
      className="bg-[var(--off-white)] py-16 lg:py-24"
    >
      <div className="sovlo-container">
        <div className="flex flex-wrap items-baseline justify-between gap-[var(--space-2)]">
          <h2
            id="koleksi-heading"
            className="sovlo-section-title text-[var(--charcoal)] text-left"
          >
            Koleksi pertama
          </h2>
          <a
            href={waCatalog}
            target="_blank"
            rel="noopener noreferrer"
            className="sovlo-btn-text text-[var(--navy)] underline underline-offset-4"
          >
            Pesan lewat WhatsApp
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => {
            const waUrl = buildWhatsAppUrl(
              `Halo SOVLO, saya ingin memesan ${product.name} (${product.color}).`
            );

            return (
              <article key={product.id} className="flex flex-col items-start text-left">
                <div
                  tabIndex={0}
                  role="img"
                  aria-label={product.imageAlt}
                  className="group relative aspect-[4/5] w-full overflow-hidden"
                >
                  {/* Default garment lookbook plate */}
                  <div
                    style={{
                      backgroundColor: product.surfaceBg,
                      color: product.surfaceText,
                    }}
                    className="absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0"
                  >
                    <div className="flex items-start justify-end">
                      <span className="bg-[var(--off-white)]/90 text-[var(--charcoal)] text-[12px] px-2.5 py-1">
                        {product.color}
                      </span>
                    </div>

                    <div
                      style={{ color: product.lineStroke }}
                      className="my-auto flex-1 flex items-center justify-center py-4"
                    >
                      <GarmentPlate
                        variant={product.sketchVariant}
                        className="w-full h-full max-w-[230px]"
                      />
                    </div>

                    <span className="text-[12px] tracking-[0.04em] opacity-75">
                      {product.imageFile}
                    </span>
                  </div>

                  {/* Hover / focus-within Navy fabric detail plate */}
                  <div className="absolute inset-0 bg-[var(--navy)] text-[var(--off-white)] flex flex-col justify-between p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 text-[var(--off-white)] pointer-events-none"
                    >
                      <GarmentPlate variant="fabric" className="w-full h-full" />
                    </div>

                    <span className="relative z-10 text-[12px] tracking-[0.04em] text-[var(--off-white)]/85">
                      Tampilan detail &middot; Bordir tonal
                    </span>

                    <div className="relative z-10 my-auto self-center">
                      <SovloMonogram
                        variant="light"
                        tonal
                        decorative
                        className="w-20"
                      />
                    </div>

                    <span className="relative z-10 text-[13px] text-[var(--off-white)]">
                      {product.description}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-[18px] font-medium text-[var(--charcoal)]">
                  {product.name}
                </h3>
                <p className="mt-1 max-w-[65ch] text-[15px] text-[var(--charcoal)]">
                  {product.description}
                </p>
                <p className="mt-1 text-[15px] font-medium text-[var(--charcoal)]">
                  {product.price}
                </p>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sovlo-btn-text mt-4 w-full text-center bg-[var(--charcoal)] text-[var(--off-white)] px-6 py-3 rounded-[var(--radius)] hover:bg-[var(--espresso)] transition-colors"
                >
                  Pesan lewat WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
