import Image from "next/image";
import sovloHitam from "@/assets/sovlo_hitam.png";
import sovloPutih from "@/assets/sovlo_putih.png";
import soHitam from "@/assets/so_hitam.png";
import soPutih from "@/assets/so_putiih.png";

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
      className={`relative block overflow-hidden aspect-[5.8/1] select-none ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={src}
        alt={decorative ? "" : "SOVLO"}
        priority={priority}
        className="w-[126%] max-w-none h-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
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
      className={`relative block overflow-hidden aspect-[4/5] select-none ${
        tonal ? "opacity-25" : ""
      } ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={src}
        alt={decorative ? "" : "Monogram SO SOVLO"}
        priority={priority}
        className="w-[178%] max-w-none h-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
    </span>
  );
}
