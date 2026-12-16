import Image from "next/image";
import sovloHitam from "@/assets/sovlo_hitam.webp";
import sovloPutih from "@/assets/sovlo_putih.webp";
import soHitam from "@/assets/so_hitam.webp";
import soPutih from "@/assets/so_putih.webp";

interface SovloLogoProps {
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}

interface SovloMonogramProps extends SovloLogoProps {
  tonal?: boolean;
}

export function SovloWordmark({
  variant = "dark",
  className = "w-32",
  priority = false,
  decorative = false,
}: SovloLogoProps) {
  const src = variant === "dark" ? sovloHitam : sovloPutih;

  return (
    <span
      className={`block select-none ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={src}
        alt={decorative ? "" : "SOVLO"}
        priority={priority}
        loading={priority ? undefined : "eager"}
        unoptimized
        className="w-full h-auto block pointer-events-none"
      />
    </span>
  );
}

export function SovloMonogram({
  variant = "dark",
  className = "w-14",
  priority = false,
  decorative = true,
  tonal = false,
}: SovloMonogramProps) {
  const src = variant === "dark" ? soHitam : soPutih;

  return (
    <span
      className={`block select-none ${tonal ? "opacity-25" : ""} ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={src}
        alt={decorative ? "" : "Monogram SO SOVLO"}
        priority={priority}
        loading={priority ? undefined : "eager"}
        unoptimized
        className="w-full h-auto block pointer-events-none"
      />
    </span>
  );
}
