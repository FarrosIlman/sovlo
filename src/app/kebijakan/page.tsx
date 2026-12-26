import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PolicyView } from "@/components/PolicyView";

export const metadata: Metadata = {
  title: "Pengiriman & Penukaran — SOVLO",
  description:
    "Informasi jadwal pengiriman Senin–Sabtu (batas proses 15.00 WIB) dan garansi tukar ukuran 7 hari SOVLO.",
  openGraph: {
    title: "Pengiriman & Penukaran — SOVLO",
    description:
      "Informasi jadwal pengiriman Senin–Sabtu (batas proses 15.00 WIB) dan garansi tukar ukuran 7 hari SOVLO.",
    images: ["/images/og-sovlo.png"],
  },
};

export default function PolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyView />
      <Footer />
    </>
  );
}
