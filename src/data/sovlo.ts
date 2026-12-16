export interface ProductItem {
  id: string;
  name: string;
  description: string;
  color: string;
  price: string;
  imageFile: string;
  imageAlt: string;
  placeholderBg: string;
  placeholderText: string;
  detailBg: string;
  detailText: string;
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

export const WHATSAPP_NUMBER = "6280000000000";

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
    placeholderBg: "#8C8275",
    placeholderText: "#1C1C1E",
    detailBg: "#3B2F2F",
    detailText: "#F5F4F0",
  },
  {
    id: "celana-lurus",
    name: "Celana Lurus",
    description: "Garis jatuh bersih dari pinggang",
    color: "Charcoal",
    price: "[isi harga]",
    imageFile: "celana.jpg",
    imageAlt: "Celana Lurus warna Charcoal dengan garis jatuh bersih dari pinggang",
    placeholderBg: "#1C1C1E",
    placeholderText: "#F5F4F0",
    detailBg: "#1E293B",
    detailText: "#F5F4F0",
  },
  {
    id: "overshirt-ringan",
    name: "Overshirt Ringan",
    description: "Lapisan luar tanpa kesan berat",
    color: "Espresso",
    price: "[isi harga]",
    imageFile: "overshirt.jpg",
    imageAlt: "Overshirt Ringan warna Espresso sebagai lapisan luar tanpa kesan berat",
    placeholderBg: "#3B2F2F",
    placeholderText: "#F5F4F0",
    detailBg: "#1C1C1E",
    detailText: "#F5F4F0",
  },
  {
    id: "kaus-rapi",
    name: "Kaus Rapi",
    description: "Dasar bersih untuk lapisan dalam",
    color: "Warm Taupe",
    price: "[isi harga]",
    imageFile: "kaus.jpg",
    imageAlt: "Kaus Rapi warna Warm Taupe",
    placeholderBg: "#8C8275",
    placeholderText: "#1C1C1E",
    detailBg: "#1C1C1E",
    detailText: "#F5F4F0",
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
