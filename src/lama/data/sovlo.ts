export type GarmentSketchVariant = "kemeja" | "celana" | "overshirt";

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  color: string;
  price: string;
  imageFile: string;
  imageSrc?: string;
  imageAlt: string;
  sketchVariant: GarmentSketchVariant;
  surfaceBg: string;
  surfaceText: string;
  lineStroke: string;
}

export interface MaterialPoint {
  label: string;
  value: string;
}

export interface ServiceHighlight {
  id: "tailoring" | "sizing" | "shipping" | "exchange";
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = "6281903411015";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "kemeja-esensial",
    name: "Kemeja Esensial",
    description: "Kerah rapi, potongan santai",
    color: "Off-White",
    price: "[isi harga]",
    imageFile: "kemeja.jpg",
    imageAlt: "Kemeja Esensial warna Off-White dengan kerah rapi dan potongan santai",
    sketchVariant: "kemeja",
    surfaceBg: "#E8E5DE",
    surfaceText: "#1C1C1E",
    lineStroke: "#1C1C1E",
  },
  {
    id: "celana-lurus",
    name: "Celana Lurus",
    description: "Garis jatuh bersih dari pinggang",
    color: "Charcoal",
    price: "[isi harga]",
    imageFile: "celana.jpg",
    imageAlt: "Celana Lurus warna Charcoal dengan garis jatuh bersih dari pinggang",
    sketchVariant: "celana",
    surfaceBg: "#1C1C1E",
    surfaceText: "#F5F4F0",
    lineStroke: "#F5F4F0",
  },
  {
    id: "overshirt-ringan",
    name: "Overshirt Ringan",
    description: "Lapisan luar tanpa kesan berat",
    color: "Espresso",
    price: "[isi harga]",
    imageFile: "overshirt.jpg",
    imageAlt: "Overshirt Ringan warna Espresso sebagai lapisan luar tanpa kesan berat",
    sketchVariant: "overshirt",
    surfaceBg: "#3B2F2F",
    surfaceText: "#F5F4F0",
    lineStroke: "#F5F4F0",
  },
];

export const MATERIAL_POINTS: MaterialPoint[] = [
  {
    label: "Bahan",
    value: "[isi jenis kain dan gramasi]",
  },
  {
    label: "Bordir tonal",
    value: "monogram sewarna kain di ujung manset dan saku belakang",
  },
  {
    label: "Label",
    value: "wordmark pada label kerah dan hangtag cotton paper",
  },
];

export const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    id: "tailoring",
    title: "Potongan bersih",
    description: "Casual-formal dari ruang rapat hingga malam",
  },
  {
    id: "sizing",
    title: "Panduan ukuran",
    description: "Konsultasi ukuran langsung lewat WhatsApp",
  },
  {
    id: "shipping",
    title: "Pengiriman rapi",
    description: "Dikemas tenang dan aman ke seluruh Indonesia",
  },
  {
    id: "exchange",
    title: "Penukaran mudah",
    description: "Kebijakan tukar ukuran yang transparan",
  },
];
