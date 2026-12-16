import { CopyrightYear } from "@/components/CopyrightYear";
import { SovloMonogram, SovloWordmark } from "@/components/SovloBrand";
import { buildWhatsAppUrl } from "@/data/sovlo";

export function Footer() {
  const waMain = buildWhatsAppUrl("Halo SOVLO, saya ingin bertanya mengenai koleksi.");
  const waSize = buildWhatsAppUrl("Halo SOVLO, saya ingin melihat panduan ukuran.");
  const waShipping = buildWhatsAppUrl("Halo SOVLO, saya ingin menanyakan info pengiriman.");
  const waExchange = buildWhatsAppUrl("Halo SOVLO, saya ingin menanyakan kebijakan penukaran.");

  return (
    <footer
      data-surface="dark"
      className="bg-[var(--charcoal)] text-[var(--off-white)] py-[var(--space-4)]"
    >
      <div className="sovlo-container grid grid-cols-1 md:grid-cols-3 gap-[var(--space-3)] text-left items-start">
        <div className="flex flex-col items-start gap-[var(--space-2)]">
          <SovloWordmark variant="light" className="w-32" />
          <p className="text-[var(--off-white)] max-w-[32ch]">
            Essential Forms, Quiet Presence.
          </p>
          <p className="text-[13px] text-[var(--off-white)]/80">
            Since 2026
          </p>
          <SovloMonogram variant="light" tonal decorative className="w-12" />
        </div>

        <nav aria-label="Kanal SOVLO" className="flex flex-col items-start gap-[var(--space-1)]">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            Instagram
          </a>
          <a
            href={waMain}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            WhatsApp
          </a>
          <span className="text-[var(--off-white)]">[marketplace]</span>
        </nav>

        <nav aria-label="Informasi layanan" className="flex flex-col items-start gap-[var(--space-1)]">
          <a
            href={waSize}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            Panduan ukuran
          </a>
          <a
            href={waShipping}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            Pengiriman
          </a>
          <a
            href={waExchange}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--off-white)] underline underline-offset-4"
          >
            Penukaran
          </a>
          <p className="mt-[var(--space-2)] text-[14px] text-[var(--off-white)]">
            <CopyrightYear />
          </p>
        </nav>
      </div>
    </footer>
  );
}
