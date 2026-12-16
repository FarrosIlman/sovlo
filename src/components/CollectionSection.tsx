import { IMAGES } from "@/data/images";
import { PRODUCTS, buildWhatsAppUrl } from "@/data/sovlo";

const wa = (text: string) => buildWhatsAppUrl(text);

export function CollectionSection() {
  return (
    <section id="koleksi" aria-labelledby="koleksi-heading" className="py-12 lg:py-20">
      <div className="sovlo-container">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="koleksi-heading" className="sovlo-section-title uppercase">Best of SOVLO</h2>
          <a href={wa("Halo SOVLO, saya ingin melihat katalog lengkap.")} target="_blank" rel="noopener noreferrer" className="sovlo-link">Lihat semua</a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <a key={p.id} href={wa(`Halo SOVLO, saya ingin memesan ${p.name} (${p.color}).`)} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="aspect-[4/5] overflow-hidden bg-[var(--stone)]">
                <img src={IMAGES.products[p.id]} alt={p.imageAlt} width={864} height={1152} loading="eager" decoding="async" className="h-full w-full object-cover object-top grayscale transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none" />
              </div>
              <h3 className="mt-3 font-medium">{p.name}</h3>
              <p className="text-[14px]">{p.color}, {p.price}</p>
              <span className="sovlo-link">Pesan</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
