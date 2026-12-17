import type { Metadata } from "next";
import Script from "next/script";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sovlo.id"),
  title: "SOVLO | Pakaian Casual-Formal Minimalis",
  description:
    "Essential Forms, Quiet Presence. Pakaian casual-formal dengan potongan bersih dan warna yang mudah dipadukan.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SOVLO",
    title: "SOVLO | Pakaian Casual-Formal Minimalis",
    description:
      "Essential Forms, Quiet Presence. Pakaian casual-formal dengan potongan bersih dan warna yang mudah dipadukan.",
    images: [
      {
        url: "/images/og-sovlo.png",
        width: 1200,
        height: 630,
        alt: "SOVLO — Essential Forms, Quiet Presence.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOVLO | Pakaian Casual-Formal Minimalis",
    description:
      "Essential Forms, Quiet Presence. Pakaian casual-formal dengan potongan bersih dan warna yang mudah dipadukan.",
    images: ["/images/og-sovlo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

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
        <LanguageProvider>{children}</LanguageProvider>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="sovlo-ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
