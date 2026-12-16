"use client";

const FOUNDED_YEAR = 2026;

export function CopyrightYear() {
  const currentYear = Math.max(FOUNDED_YEAR, new Date().getFullYear());
  const yearLabel =
    currentYear > FOUNDED_YEAR
      ? `${FOUNDED_YEAR}\u2013${currentYear}`
      : `${FOUNDED_YEAR}`;

  return <span suppressHydrationWarning>&copy; {yearLabel} SOVLO</span>;
}
