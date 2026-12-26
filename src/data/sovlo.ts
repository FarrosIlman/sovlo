export type ProductAvailability =
  | "coming_soon"
  | "pre_order"
  | "available"
  | "sold_out";

export type ProductCategory = "top" | "bottom";

export type SizeCode = "S" | "M" | "L" | "XL";

export interface ProductItem {
  id: string;
  slug: string;
  category: ProductCategory;
  name: string;
  description: string;
  color: string;
  price: string;
  availability: ProductAvailability;
  availableSizes: readonly SizeCode[];
  imageFile: string;
  gallery: string[];
  imageAlt: string;
  marketplace?: {
    shopee?: string;
    tokopedia?: string;
  };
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

export interface TopSizeRow {
  size: string;
  chest: number;
  length: number;
  shoulder: number;
  sleeve: number;
}

export interface BottomSizeRow {
  size: string;
  inch: string;
  waist: string;
  thigh: number;
  length: number;
  hem: number;
}

export const AVAILABLE_SIZES: readonly SizeCode[] = ["S", "M", "L", "XL"];

export const WHATSAPP_NUMBER = "6281903411015";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "kemeja-esensial",
    slug: "kemeja-esensial",
    category: "top",
    name: "Essential Relaxed Shirt",
    description: "Kerah terstruktur dengan potongan santai yang rapi sepanjang hari",
    color: "Off-White",
    price: "Rp 199.000",
    availability: "pre_order",
    availableSizes: ["S", "M", "L", "XL"],
    imageFile: "kemeja.jpg",
    gallery: [
      "/images/kemeja.webp",
      "/images/label.webp",
      "/images/bordir.webp",
      "/images/bahan.webp",
    ],
    imageAlt:
      "Essential Relaxed Shirt warna Off-White dengan kerah terstruktur dan potongan santai",
    marketplace: {},
    placeholderBg: "#8C8275",
    placeholderText: "#1C1C1E",
    detailBg: "#3B2F2F",
    detailText: "#F5F4F0",
  },
  {
    id: "celana-lurus",
    slug: "celana-lurus",
    category: "bottom",
    name: "Tailored Straight Trousers",
    description:
      "Potongan lurus dengan lipit halus dan jatuh kain yang bersih dari pinggang",
    color: "Charcoal",
    price: "Rp 229.000",
    availability: "pre_order",
    availableSizes: ["S", "M", "L", "XL"],
    imageFile: "celana.jpg",
    gallery: [
      "/images/celana.webp",
      "/images/bahan.webp",
      "/images/bordir.webp",
    ],
    imageAlt:
      "Tailored Straight Trousers warna Charcoal dengan lipit halus dan jatuh kain bersih",
    marketplace: {},
    placeholderBg: "#1C1C1E",
    placeholderText: "#F5F4F0",
    detailBg: "#1E293B",
    detailText: "#F5F4F0",
  },
  {
    id: "overshirt-ringan",
    slug: "overshirt-ringan",
    category: "top",
    name: "Structured Light Overshirt",
    description:
      "Lapisan luar berstruktur ringan untuk transisi kasual ke formal",
    color: "Espresso",
    price: "Rp 249.000",
    availability: "pre_order",
    availableSizes: ["S", "M", "L", "XL"],
    imageFile: "overshirt.jpg",
    gallery: [
      "/images/overshirt.webp",
      "/images/bordir.webp",
      "/images/bahan.webp",
      "/images/label.webp",
    ],
    imageAlt:
      "Structured Light Overshirt warna Espresso sebagai lapisan luar berstruktur ringan",
    marketplace: {},
    placeholderBg: "#3B2F2F",
    placeholderText: "#F5F4F0",
    detailBg: "#1C1C1E",
    detailText: "#F5F4F0",
  },
  {
    id: "kaus-rapi",
    slug: "kaus-rapi",
    category: "top",
    name: "Heavyweight Essential Tee",
    description:
      "Kaus katun tebal berpotongan rapi sebagai dasar layering harian",
    color: "Warm Taupe",
    price: "Rp 129.000",
    availability: "pre_order",
    availableSizes: ["S", "M", "L", "XL"],
    imageFile: "kaus.jpg",
    gallery: ["/images/kaus.webp", "/images/bahan.webp", "/images/label.webp"],
    imageAlt: "Heavyweight Essential Tee warna Warm Taupe berpotongan rapi",
    marketplace: {},
    placeholderBg: "#8C8275",
    placeholderText: "#1C1C1E",
    detailBg: "#1C1C1E",
    detailText: "#F5F4F0",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export const MATERIAL_POINTS: MaterialPoint[] = [
  {
    label: "Bahan",
    value:
      "Katun pilihan bernapas 150–240 GSM dengan jahitan rapat yang menjaga siluet rapi.",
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
    description: "Tabel ukuran S–XL tersedia di halaman ini",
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

export const SIZE_GUIDE_TOPS: TopSizeRow[] = [
  { size: "S", chest: 53, length: 70, shoulder: 45, sleeve: 60 },
  { size: "M", chest: 56, length: 72, shoulder: 47, sleeve: 61 },
  { size: "L", chest: 59, length: 74, shoulder: 49, sleeve: 62 },
  { size: "XL", chest: 62, length: 76, shoulder: 51, sleeve: 63 },
];

export const SIZE_GUIDE_BOTTOMS: BottomSizeRow[] = [
  { size: "S", inch: "29–30", waist: "76–79", thigh: 32, length: 99, hem: 20 },
  { size: "M", inch: "31–32", waist: "80–83", thigh: 33.5, length: 101, hem: 21 },
  { size: "L", inch: "33–34", waist: "84–88", thigh: 35, length: 103, hem: 22 },
  { size: "XL", inch: "35–36", waist: "89–93", thigh: 36.5, length: 104, hem: 23 },
];
