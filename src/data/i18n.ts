import type { ProductAvailability } from "@/data/sovlo";

export type Locale = "id" | "en";

export interface ProductTranslation {
  name: string;
  description: string;
  color: string;
  imageAlt: string;
  waMessage: string;
  fabricNote: string;
  fitNote: string;
  details: [string, string, string];
}

export interface Translations {
  meta: {
    title: string;
  };
  nav: {
    topLinks: {
      sizeGuide: string;
      shipping: string;
      whatsapp: string;
    };
    links: {
      collection: string;
      material: string;
      story: string;
      updates: string;
    };
    menuButton: string;
    closeButton: string;
    ariaMainNav: string;
    ariaMobileNav: string;
    ariaMobileDialog: string;
    ariaTopLogo: string;
    ariaLanguageGroup: string;
    waMessages: {
      main: string;
      shipping: string;
    };
  };
  hero: {
    line1: string;
    line2: string;
    line3: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stampLines: [string, string, string];
    imgAlt: string;
    waMessage: string;
  };
  material: {
    ariaLabel: string;
    cta: string;
    items: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string }
    ];
  };
  story: {
    eyebrow: string;
    line1: string;
    line2: string;
    body: string;
    cta: string;
    imgAlt: string;
  };
  services: {
    ariaLabel: string;
    items: Record<
      "tailoring" | "sizing" | "shipping" | "exchange",
      { title: string; description: string }
    >;
  };
  collection: {
    heading: string;
    viewAll: string;
    orderBtn: string;
    modalOrderCta: string;
    viewDetailsLink: string;
    sizeGuideLink: string;
    closeModal: string;
    priceFallback: string;
    sizeLabel: string;
    sizeConnector: string;
    waCatalog: string;
    products: Record<string, ProductTranslation>;
  };
  productDetail: {
    breadcrumbHome: string;
    breadcrumbCollection: string;
    statusLabels: Record<ProductAvailability, string>;
    ctaLabels: Record<ProductAvailability, string>;
    marketplaceLabel: string;
    fabricHeading: string;
    careHeading: string;
    sizeChartHeading: string;
    relatedHeading: string;
    careInstructions: [string, string, string, string];
  };
  sizeGuide: {
    heading: string;
    unitNote: string;
    topsTitle: string;
    bottomsTitle: string;
    topsHeaders: [string, string, string, string, string];
    bottomsHeaders: [string, string, string, string, string];
    fitNote: string;
    consultCta: string;
    waConsult: string;
  };
  newsletter: {
    heading: string;
    subtitle: string;
    emailLabel: string;
    placeholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    errorMsg: string;
    serverErrorMsg: string;
  };
  footer: {
    since: string;
    marketplaceComingSoon: string;
    ariaChannels: string;
    ariaServices: string;
    links: {
      sizeGuide: string;
      shipping: string;
      exchange: string;
    };
    waMessages: {
      main: string;
      shipping: string;
      exchange: string;
    };
  };
  notFound: {
    code: string;
    heading: string;
    body: string;
    backCta: string;
  };
}

export const DICTIONARY: Record<Locale, Translations> = {
  id: {
    meta: {
      title: "SOVLO | Pakaian Casual-Formal Minimalis",
    },
    nav: {
      topLinks: {
        sizeGuide: "Panduan ukuran",
        shipping: "Pengiriman",
        whatsapp: "WhatsApp",
      },
      links: {
        collection: "Koleksi",
        material: "Material",
        story: "Cerita",
        updates: "Daftar kabar",
      },
      menuButton: "Menu",
      closeButton: "Tutup",
      ariaMainNav: "Navigasi utama",
      ariaMobileNav: "Navigasi mobile",
      ariaMobileDialog: "Menu navigasi",
      ariaTopLogo: "SOVLO — Kembali ke atas",
      ariaLanguageGroup: "Pilih bahasa",
      waMessages: {
        main: "Halo SOVLO, saya ingin bertanya mengenai koleksi.",
        shipping: "Halo SOVLO, saya ingin menanyakan info pengiriman.",
      },
    },
    hero: {
      line1: "Essential",
      line2: "forms, quiet",
      line3: "presence.",
      ctaPrimary: "Lihat koleksi",
      ctaSecondary: "Pesan via WhatsApp",
      stampLines: ["Koleksi", "pertama", "2026"],
      imgAlt: "Model memakai koleksi SOVLO",
      waMessage: "Halo SOVLO, saya ingin bertanya tentang koleksi.",
    },
    material: {
      ariaLabel: "Material dan detail",
      cta: "Lihat koleksi",
      items: [
        {
          label: "Bahan",
          value: "Katun pilihan bernapas — detail spesifikasi segera hadir",
        },
        {
          label: "Bordir tonal",
          value: "monogram sewarna kain di ujung manset dan saku belakang",
        },
        {
          label: "Label",
          value: "wordmark pada label kerah dan hangtag cotton paper",
        },
      ],
    },
    story: {
      eyebrow: "Cerita SOVLO",
      line1: "Quiet",
      line2: "presence",
      body: "Tenang, tetapi tetap terasa hadir. Bentuk esensial, warna yang mudah dipadukan, dan detail yang baru terlihat saat didekati.",
      cta: "Jelajahi koleksi",
      imgAlt: "Model SOVLO",
    },
    services: {
      ariaLabel: "Layanan SOVLO",
      items: {
        tailoring: {
          title: "Potongan bersih",
          description: "Casual-formal dari ruang rapat hingga malam",
        },
        sizing: {
          title: "Panduan ukuran",
          description: "Tabel ukuran S–XL tersedia di halaman ini",
        },
        shipping: {
          title: "Pengiriman rapi",
          description: "Dikemas tenang dan aman ke seluruh Indonesia",
        },
        exchange: {
          title: "Penukaran mudah",
          description: "Kebijakan tukar ukuran yang transparan",
        },
      },
    },
    collection: {
      heading: "Best of SOVLO",
      viewAll: "Lihat semua",
      orderBtn: "Pesan",
      modalOrderCta: "Pesan lewat WhatsApp",
      viewDetailsLink: "Lihat detail produk",
      sizeGuideLink: "Panduan ukuran",
      closeModal: "Tutup",
      priceFallback: "Segera hadir",
      sizeLabel: "Pilih ukuran",
      sizeConnector: "ukuran",
      waCatalog: "Halo SOVLO, saya ingin melihat katalog lengkap.",
      products: {
        "kemeja-esensial": {
          name: "Essential Relaxed Shirt",
          description:
            "Kerah terstruktur dengan potongan santai yang rapi sepanjang hari",
          color: "Off-White",
          imageAlt:
            "Essential Relaxed Shirt warna Off-White dengan kerah terstruktur dan potongan santai",
          waMessage:
            "Halo SOVLO, saya ingin memesan Essential Relaxed Shirt (Off-White).",
          fabricNote:
            "Katun twill tenun halus yang bernapas dan lembut di kulit — spesifikasi gramasi lengkap segera diumumkan.",
          fitNote:
            "Potongan relaxed tailored yang jatuh rapi tanpa terasa kaku.",
          details: [
            "Kerah terstruktur dengan jahitan tepi rapi",
            "Bordir monogram SO tonal di ujung manset",
            "Label kerah tenun halus dan hangtag cotton paper",
          ],
        },
        "celana-lurus": {
          name: "Tailored Straight Trousers",
          description:
            "Potongan lurus dengan lipit halus dan jatuh kain yang bersih dari pinggang",
          color: "Charcoal",
          imageAlt:
            "Tailored Straight Trousers warna Charcoal dengan lipit halus dan jatuh kain bersih",
          waMessage:
            "Halo SOVLO, saya ingin memesan Tailored Straight Trousers (Charcoal).",
          fabricNote:
            "Kain campuran terstruktur dengan drape vertikal bersih dan tahan kusut — spesifikasi gramasi segera diumumkan.",
          fitNote:
            "Garis lurus dari pinggang hingga mata kaki untuk transisi kantor ke malam.",
          details: [
            "Lipit depan halus untuk ruang gerak nyaman",
            "Bordir monogram SO tonal di saku belakang",
            "Kancing tonal tersembunyi dan jahitan dalam bersih",
          ],
        },
        "overshirt-ringan": {
          name: "Structured Light Overshirt",
          description:
            "Lapisan luar berstruktur ringan untuk transisi kasual ke formal",
          color: "Espresso",
          imageAlt:
            "Structured Light Overshirt warna Espresso sebagai lapisan luar berstruktur ringan",
          waMessage:
            "Halo SOVLO, saya ingin memesan Structured Light Overshirt (Espresso).",
          fabricNote:
            "Katun bertekstur ringan dengan struktur bahu rapi tanpa terasa berat — spesifikasi gramasi segera diumumkan.",
          fitNote:
            "Didesain sedikit lapang agar nyaman melapisi kemeja atau kaus.",
          details: [
            "Konstruksi lapisan luar ringan bernapas untuk iklim tropis",
            "Saku dada minimalis dengan jahitan presisi",
            "Bordir monogram SO tonal di manset",
          ],
        },
        "kaus-rapi": {
          name: "Heavyweight Essential Tee",
          description:
            "Kaus katun tebal berpotongan rapi sebagai dasar layering harian",
          color: "Warm Taupe",
          imageAlt: "Heavyweight Essential Tee warna Warm Taupe berpotongan rapi",
          waMessage:
            "Halo SOVLO, saya ingin memesan Heavyweight Essential Tee (Warm Taupe).",
          fabricNote:
            "Katun jersey tebal dengan permukaan padat yang menjaga siluet kerah — spesifikasi gramasi segera diumumkan.",
          fitNote:
            "Bahu turun ringan dengan garis leher rapat dan bersih.",
          details: [
            "Rib kerah kokoh yang tidak mudah melar",
            "Tekstur katun tebal yang tidak menerawang",
            "Jahitan bahu diperkuat dan label tenun lembut",
          ],
        },
      },
    },
    productDetail: {
      breadcrumbHome: "Beranda",
      breadcrumbCollection: "Koleksi",
      statusLabels: {
        coming_soon: "Koleksi 01 — Segera Hadir",
        pre_order: "Pre-Order Dibuka",
        available: "Tersedia",
        sold_out: "Stok Habis",
      },
      ctaLabels: {
        coming_soon: "Daftar Minat via WhatsApp",
        pre_order: "Pre-Order via WhatsApp",
        available: "Pesan lewat WhatsApp",
        sold_out: "Kabari Jika Restock",
      },
      marketplaceLabel: "Juga tersedia di",
      fabricHeading: "Material & Detail",
      careHeading: "Perawatan Kain",
      sizeChartHeading: "Panduan Ukuran",
      relatedHeading: "Lengkapi Tampilan",
      careInstructions: [
        "Cuci dengan air dingin secara lembut atau gunakan laundry bag",
        "Gunakan deterjen ringan tanpa pemutih",
        "Jemur di tempat teduh tanpa paparan matahari langsung",
        "Setrika dengan suhu sedang dari bagian dalam kain",
      ],
    },
    sizeGuide: {
      heading: "Panduan ukuran",
      unitNote: "Semua ukuran dalam sentimeter (cm)",
      topsTitle: "Atasan (Shirt, Overshirt, Tee)",
      bottomsTitle: "Bawahan (Tailored Trousers)",
      topsHeaders: ["Ukuran", "Lebar dada", "Panjang", "Bahu", "Lengan"],
      bottomsHeaders: ["Ukuran", "Pinggang", "Paha", "Panjang", "Lebar bawah"],
      fitNote:
        "Potongan relaxed tailored. Pilih ukuran yang biasa dipakai untuk jatuh santai, atau turun satu ukuran untuk siluet lebih pas. Toleransi ukuran ±1–2 cm.",
      consultCta: "Konsultasi ukuran lewat WhatsApp",
      waConsult: "Halo SOVLO, saya ingin konsultasi ukuran yang paling pas.",
    },
    newsletter: {
      heading: "Dapatkan kabar koleksi berikutnya",
      subtitle:
        "Terima pemberitahuan saat koleksi baru dan stok ukuran kembali tersedia.",
      emailLabel: "Alamat email",
      placeholder: "nama@email.com",
      submitBtn: "Daftar",
      submittingBtn: "Mengirim...",
      successMsg:
        "Sudah terdaftar. Kabar berikutnya akan kami kirim ke email kamu.",
      errorMsg: "Email belum valid. Periksa lagi, contoh: nama@email.com.",
      serverErrorMsg: "Gagal mengirim. Coba beberapa saat lagi.",
    },
    footer: {
      since: "Since 2026",
      marketplaceComingSoon: "Marketplace — segera hadir",
      ariaChannels: "Kanal SOVLO",
      ariaServices: "Informasi layanan",
      links: {
        sizeGuide: "Panduan ukuran",
        shipping: "Pengiriman",
        exchange: "Penukaran",
      },
      waMessages: {
        main: "Halo SOVLO, saya ingin bertanya mengenai koleksi.",
        shipping: "Halo SOVLO, saya ingin menanyakan info pengiriman.",
        exchange: "Halo SOVLO, saya ingin menanyakan kebijakan penukaran.",
      },
    },
    notFound: {
      code: "404",
      heading: "Halaman tidak ditemukan",
      body: "Tautan yang kamu tuju belum tersedia atau telah dipindahkan. Silakan kembali ke beranda untuk melihat koleksi SOVLO.",
      backCta: "Kembali ke beranda",
    },
  },
  en: {
    meta: {
      title: "SOVLO | Minimalist Casual-Formal Apparel",
    },
    nav: {
      topLinks: {
        sizeGuide: "Size guide",
        shipping: "Shipping",
        whatsapp: "WhatsApp",
      },
      links: {
        collection: "Collection",
        material: "Materials",
        story: "Story",
        updates: "Updates",
      },
      menuButton: "Menu",
      closeButton: "Close",
      ariaMainNav: "Primary navigation",
      ariaMobileNav: "Mobile navigation",
      ariaMobileDialog: "Navigation menu",
      ariaTopLogo: "SOVLO — Back to top",
      ariaLanguageGroup: "Select language",
      waMessages: {
        main: "Hello SOVLO, I would like to inquire about the collection.",
        shipping: "Hello SOVLO, I would like to ask about shipping info.",
      },
    },
    hero: {
      line1: "Essential",
      line2: "forms, quiet",
      line3: "presence.",
      ctaPrimary: "Explore collection",
      ctaSecondary: "Order via WhatsApp",
      stampLines: ["First", "collection", "2026"],
      imgAlt: "Model wearing SOVLO collection",
      waMessage: "Hello SOVLO, I would like to ask about the collection.",
    },
    material: {
      ariaLabel: "Materials and details",
      cta: "View collection",
      items: [
        {
          label: "Fabric",
          value: "Selected breathable cotton — full fabric specs coming soon",
        },
        {
          label: "Tonal embroidery",
          value: "tone-on-tone monogram on the cuff and back pocket",
        },
        {
          label: "Label",
          value: "wordmark on the collar label and cotton paper hangtag",
        },
      ],
    },
    story: {
      eyebrow: "SOVLO Story",
      line1: "Quiet",
      line2: "presence",
      body: "Calm, yet unmistakably present. Essential silhouettes, effortless neutral tones, and subtle details revealed up close.",
      cta: "Explore collection",
      imgAlt: "SOVLO model portrait",
    },
    services: {
      ariaLabel: "SOVLO services",
      items: {
        tailoring: {
          title: "Clean tailoring",
          description: "Casual-formal from boardrooms to evenings",
        },
        sizing: {
          title: "Size guide",
          description: "Full S–XL size chart available on this page",
        },
        shipping: {
          title: "Careful delivery",
          description: "Packed neatly and shipped across Indonesia",
        },
        exchange: {
          title: "Easy exchange",
          description: "Clear and straightforward size exchange policy",
        },
      },
    },
    collection: {
      heading: "Best of SOVLO",
      viewAll: "View all",
      orderBtn: "Order",
      modalOrderCta: "Order via WhatsApp",
      viewDetailsLink: "View full details",
      sizeGuideLink: "Size guide",
      closeModal: "Close",
      priceFallback: "Coming soon",
      sizeLabel: "Select size",
      sizeConnector: "in size",
      waCatalog: "Hello SOVLO, I would like to view the full catalog.",
      products: {
        "kemeja-esensial": {
          name: "Essential Relaxed Shirt",
          description:
            "Structured collar with an effortless, clean drape all day",
          color: "Off-White",
          imageAlt:
            "Essential Relaxed Shirt in Off-White with a structured collar and relaxed drape",
          waMessage:
            "Hello SOVLO, I would like to order Essential Relaxed Shirt (Off-White).",
          fabricNote:
            "Breathable fine-weave cotton twill with a soft handfeel — exact GSM specification coming soon.",
          fitNote:
            "Relaxed tailored silhouette that drapes cleanly without stiffness.",
          details: [
            "Structured collar with fine edge stitching",
            "Tone-on-tone SO monogram embroidery on the cuff",
            "Soft woven collar label and cotton paper hangtag",
          ],
        },
        "celana-lurus": {
          name: "Tailored Straight Trousers",
          description:
            "Clean straight-leg cut with subtle pleats and sharp vertical drape",
          color: "Charcoal",
          imageAlt:
            "Tailored Straight Trousers in Charcoal with subtle pleats and clean vertical drape",
          waMessage:
            "Hello SOVLO, I would like to order Tailored Straight Trousers (Charcoal).",
          fabricNote:
            "Structured blended suiting cloth with clean vertical drape and crease recovery — exact GSM coming soon.",
          fitNote:
            "Clean straight leg from waist to ankle for effortless day-to-night wear.",
          details: [
            "Subtle front pleats for natural movement",
            "Tone-on-tone SO monogram embroidery at the back pocket",
            "Concealed tonal closure and clean interior seams",
          ],
        },
        "overshirt-ringan": {
          name: "Structured Light Overshirt",
          description:
            "Lightweight structured outer layer built for casual-formal layering",
          color: "Espresso",
          imageAlt:
            "Structured Light Overshirt in Espresso for casual-formal layering",
          waMessage:
            "Hello SOVLO, I would like to order Structured Light Overshirt (Espresso).",
          fabricNote:
            "Crisp lightweight textured cotton balancing shoulder structure and breathability — exact GSM coming soon.",
          fitNote:
            "Cut with subtle ease to layer cleanly over shirts or tees.",
          details: [
            "Breathable outer layer tailored for tropical climates",
            "Minimalist chest pocket with precise stitching",
            "Tone-on-tone SO monogram embroidery on the cuff",
          ],
        },
        "kaus-rapi": {
          name: "Heavyweight Essential Tee",
          description:
            "Crisp heavyweight cotton tee cut cleanly for everyday layering",
          color: "Warm Taupe",
          imageAlt:
            "Heavyweight Essential Tee in Warm Taupe cut for everyday layering",
          waMessage:
            "Hello SOVLO, I would like to order Heavyweight Essential Tee (Warm Taupe).",
          fabricNote:
            "Dense heavyweight cotton jersey engineered to hold a crisp collar line — exact GSM coming soon.",
          fitNote:
            "Slightly relaxed shoulder with a clean, close neckline.",
          details: [
            "Structured ribbed collar that retains its shape",
            "Opaque heavyweight cotton drape",
            "Reinforced shoulder seams and soft woven neck label",
          ],
        },
      },
    },
    productDetail: {
      breadcrumbHome: "Home",
      breadcrumbCollection: "Collection",
      statusLabels: {
        coming_soon: "Collection 01 — Coming Soon",
        pre_order: "Pre-Order Open",
        available: "In Stock",
        sold_out: "Sold Out",
      },
      ctaLabels: {
        coming_soon: "Register Interest via WhatsApp",
        pre_order: "Pre-Order via WhatsApp",
        available: "Order via WhatsApp",
        sold_out: "Notify Me on Restock",
      },
      marketplaceLabel: "Also available on",
      fabricHeading: "Materials & Details",
      careHeading: "Fabric Care",
      sizeChartHeading: "Size Guide",
      relatedHeading: "Complete the Look",
      careInstructions: [
        "Gentle cold wash or wash inside a mesh laundry bag",
        "Use mild detergent without bleach",
        "Dry flat or hang in shade away from direct sunlight",
        "Steam or iron on medium heat from the inside out",
      ],
    },
    sizeGuide: {
      heading: "Size guide",
      unitNote: "All measurements in centimeters (cm)",
      topsTitle: "Tops (Shirts, Overshirts, Tees)",
      bottomsTitle: "Bottoms (Tailored Trousers)",
      topsHeaders: ["Size", "Chest width", "Length", "Shoulder", "Sleeve"],
      bottomsHeaders: ["Size", "Waist", "Thigh", "Length", "Hem width"],
      fitNote:
        "Relaxed tailored fit. Choose your usual size for an easy drape, or size down for a closer silhouette. Tolerance ±1–2 cm.",
      consultCta: "Size consultation via WhatsApp",
      waConsult:
        "Hello SOVLO, I would like sizing advice for the best fit.",
    },
    newsletter: {
      heading: "Get updates on upcoming releases",
      subtitle:
        "Receive a quiet dispatch when new collections and size restocks arrive.",
      emailLabel: "Email address",
      placeholder: "name@email.com",
      submitBtn: "Subscribe",
      submittingBtn: "Sending...",
      successMsg:
        "You're registered. We'll send upcoming release notes to your inbox.",
      errorMsg: "Invalid email address. Please check again, e.g. name@email.com.",
      serverErrorMsg: "Unable to submit right now. Please try again shortly.",
    },
    footer: {
      since: "Since 2026",
      marketplaceComingSoon: "Marketplace — coming soon",
      ariaChannels: "SOVLO channels",
      ariaServices: "Customer care",
      links: {
        sizeGuide: "Size guide",
        shipping: "Shipping",
        exchange: "Exchange",
      },
      waMessages: {
        main: "Hello SOVLO, I would like to inquire about the collection.",
        shipping: "Hello SOVLO, I would like to ask about shipping info.",
        exchange: "Hello SOVLO, I would like to ask about the exchange policy.",
      },
    },
    notFound: {
      code: "404",
      heading: "Page not found",
      body: "The page you are looking for is unavailable or has moved. Return to the home page to explore the SOVLO collection.",
      backCta: "Back to home",
    },
  },
};
