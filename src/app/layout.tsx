import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOVLO | Pakaian Casual-Formal Minimalis",
  description:
    "Essential Forms, Quiet Presence. Pakaian casual-formal dengan potongan bersih dan warna yang mudah dipadukan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Jost:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--off-white)] text-[var(--charcoal)] text-left antialiased">
        {children}
      </body>
    </html>
  );
}
