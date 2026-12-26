import type { ProductAvailability } from "@/data/sovlo";

export type Locale = "id" | "en";

export function buildProductOrderMessage(
  locale: Locale,
  name: string,
  color: string,
  size: string
): string {
  if (locale === "en") {
    return `Hello SOVLO, I would like to order ${name} (${color}) - Size ${size}. Is it available?`;
  }
  return `Halo SOVLO, saya ingin memesan ${name} (${color}) - Ukuran ${size}. Apakah tersedia?`;
}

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
    shippingHeading: string;
    policyLinkLabel: string;
    relatedHeading: string;
    careInstructions: [string, string, string, string];
  };
  sizeGuide: {
    heading: string;
    unitNote: string;
    modelReference: string;
    topsTitle: string;
    bottomsTitle: string;
    topsHeaders: [string, string, string, string, string];
    bottomsHeaders: [string, string, string, string, string];
    fitNote: string;
    consultCta: string;
    waConsult: string;
  };
  policy: {
    breadcrumbCurrent: string;
    heading: string;
    intro: string;
    shipping: {
      eyebrow: string;
      title: string;
      summary: string;
      points: [string, string, string];
    };
    exchange: {
      eyebrow: string;
      title: string;
      summary: string;
      points: [string, string, string, string];
    };
    helpHeading: string;
    helpBody: string;
    helpCta: string;
    waPolicyHelp: string;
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
          value:
            "Katun pilihan bernapas dengan gramasi terukur 150–240 GSM dan konstruksi jahitan rapat.",
        },
        {
          label: "Bordir tonal",
          value: "monogram SO sewarna kain di ujung manset dan saku belakang",
        },
        {
          label: "Label",
          value: "wordmark SOVLO pada label kerah tenun dan hangtag cotton paper",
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
      modalOrderCta: "Pesan via WhatsApp",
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
            "Katun Poplin pilihan ~150 GSM, adem, lembut di kulit, dan berstruktur ringan dengan jahitan rapat.",
          fitNote:
            "Potongan relaxed tailored yang jatuh rapi tanpa terasa kaku.",
          details: [
            "Kerah terstruktur dengan jahitan tepi presisi",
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
            "Cotton-Twill / Semi-wool terstruktur ~240 GSM dengan lipit depan halus dan jatuh kain vertikal yang bersih.",
          fitNote:
            "Garis lurus dari pinggang hingga mata kaki untuk transisi kantor ke malam.",
          details: [
            "Lipit depan halus untuk ruang gerak nyaman",
            "Bordir monogram SO tonal di saku belakang",
            "Kancing tonal tersembunyi dan jahitan dalam rapat",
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
            "Cotton Twill ringan ~230 GSM yang tahan bentuk dan tetap bernapas untuk kebutuhan layering harian.",
          fitNote:
            "Didesain sedikit lapang agar nyaman melapisi kemeja atau kaus.",
          details: [
            "Konstruksi lapisan luar ringan bernapas untuk iklim tropis",
            "Saku dada minimalis dengan jahitan rapat presisi",
            "Bordir monogram SO tonal di ujung manset",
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
            "Heavyweight Combed Cotton ~235 GSM, pre-shrunk, dengan permukaan padat dan kerah rib tebal yang tidak mudah melar.",
          fitNote:
            "Bahu turun ringan dengan garis leher rapat dan bersih.",
          details: [
            "Kerah rib tebal berstruktur yang menjaga bentuk",
            "Tekstur katun tebal pre-shrunk yang tidak menerawang",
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
        pre_order: "Koleksi 01 — Pre-Order",
        available: "Tersedia",
        sold_out: "Stok Habis",
      },
      ctaLabels: {
        coming_soon: "Daftar Minat via WhatsApp",
        pre_order: "Pesan via WhatsApp",
        available: "Pesan via WhatsApp",
        sold_out: "Kabari Jika Restock",
      },
      marketplaceLabel: "Juga tersedia di",
      fabricHeading: "Material & Detail",
      careHeading: "Perawatan Kain",
      sizeChartHeading: "Panduan Ukuran",
      shippingHeading: "Pengiriman & Penukaran",
      policyLinkLabel: "Baca kebijakan lengkap",
      relatedHeading: "Lengkapi Tampilan",
      careInstructions: [
        "Cuci dengan air dingin (mode lembut / cuci tangan)",
        "Balik bagian dalam pakaian saat menjemur di tempat teduh",
        "Hindari pemutih dan deterjen keras",
        "Setrika dengan suhu sedang dari bagian dalam kain",
      ],
    },
    sizeGuide: {
      heading: "Panduan ukuran",
      unitNote: "Semua ukuran dalam sentimeter (cm)",
      modelReference: "Model tinggi 176 cm, berat 67 kg — mengenakan ukuran M",
      topsTitle: "Atasan (Shirt, Overshirt, Tee)",
      bottomsTitle: "Bawahan (Tailored Trousers)",
      topsHeaders: ["Ukuran", "Lebar dada", "Panjang", "Bahu", "Lengan"],
      bottomsHeaders: ["Ukuran", "Pinggang", "Paha", "Panjang", "Lebar bawah"],
      fitNote:
        "Potongan relaxed tailored. Pilih ukuran yang biasa dipakai untuk jatuh santai, atau turun satu ukuran untuk siluet lebih pas. Toleransi ukuran ±1–2 cm.",
      consultCta: "Konsultasi ukuran lewat WhatsApp",
      waConsult: "Halo SOVLO, saya ingin konsultasi ukuran yang paling pas.",
    },
    policy: {
      breadcrumbCurrent: "Pengiriman & Penukaran",
      heading: "Pengiriman & Penukaran",
      intro:
        "Kami menjaga proses pengiriman dan penukaran ukuran tetap sederhana, rapi, dan transparan agar kamu berbelanja dengan tenang.",
      shipping: {
        eyebrow: "01 — Pengiriman",
        title: "Jadwal & Pengemasan",
        summary:
          "Pengiriman dilakukan setiap Senin–Sabtu. Pesanan yang terkonfirmasi sebelum pukul 15.00 WIB diproses di hari yang sama.",
        points: [
          "Pesanan setelah 15.00 WIB atau pada hari Minggu / libur nasional diproses pada hari kerja berikutnya.",
          "Setiap pakaian dilipat rapi dan dikemas dengan pelindung agar tiba aman ke seluruh Indonesia.",
          "Nomor resi pengiriman akan dibagikan langsung melalui WhatsApp setelah paket diserahkan ke ekspedisi.",
        ],
      },
      exchange: {
        eyebrow: "02 — Penukaran Ukuran",
        title: "Garansi Tukar Ukuran 7 Hari",
        summary:
          "Kami memberikan garansi tukar ukuran maksimal 7 hari sejak paket diterima.",
        points: [
          "Produk belum pernah dicuci maupun dipakai untuk beraktivitas.",
          "Produk dalam kondisi bersih dan bebas aroma parfum atau bau lainnya.",
          "Label tenun dan hangtag cotton paper masih terpasang utuh.",
          "Ongkos kirim penukaran ditanggung pembeli — gratis ongkir dua arah apabila terdapat cacat produksi atau salah kirim dari SOVLO.",
        ],
      },
      helpHeading: "Butuh bantuan pesanan atau ukuran?",
      helpBody:
        "Hubungi tim kami langsung melalui WhatsApp untuk konfirmasi stok ukuran, pelacakan paket, atau pengajuan penukaran.",
      helpCta: "Hubungi via WhatsApp",
      waPolicyHelp:
        "Halo SOVLO, saya ingin bertanya mengenai pengiriman / penukaran ukuran.",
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
          value:
            "Breathable selected cotton in measured 150–240 GSM weights with dense, refined stitching.",
        },
        {
          label: "Tonal embroidery",
          value: "tone-on-tone SO monogram on the cuff and back pocket",
        },
        {
          label: "Label",
          value: "SOVLO wordmark on the woven collar label and cotton paper hangtag",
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
            "Selected Cotton Poplin ~150 GSM — breathable, crisp, and lightweight with dense edge stitching.",
          fitNote:
            "Relaxed tailored silhouette that drapes cleanly without stiffness.",
          details: [
            "Structured collar with precise edge stitching",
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
            "Structured Cotton-Twill / Semi-wool ~240 GSM with subtle front pleats and sharp vertical drape.",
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
            "Light Cotton Twill ~230 GSM that holds its shape cleanly and breathes well for everyday layering.",
          fitNote:
            "Cut with subtle ease to layer cleanly over shirts or tees.",
          details: [
            "Breathable outer layer tailored for tropical climates",
            "Minimalist chest pocket with dense precision stitching",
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
            "Heavyweight Combed Cotton ~235 GSM, pre-shrunk, finished with a structured thick ribbed collar.",
          fitNote:
            "Slightly relaxed shoulder with a clean, close neckline.",
          details: [
            "Thick ribbed collar engineered to retain its shape",
            "Opaque pre-shrunk heavyweight cotton drape",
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
        pre_order: "Collection 01 — Pre-Order",
        available: "In Stock",
        sold_out: "Sold Out",
      },
      ctaLabels: {
        coming_soon: "Register Interest via WhatsApp",
        pre_order: "Order via WhatsApp",
        available: "Order via WhatsApp",
        sold_out: "Notify Me on Restock",
      },
      marketplaceLabel: "Also available on",
      fabricHeading: "Materials & Details",
      careHeading: "Fabric Care",
      sizeChartHeading: "Size Guide",
      shippingHeading: "Shipping & Exchange",
      policyLinkLabel: "Read full policy",
      relatedHeading: "Complete the Look",
      careInstructions: [
        "Wash in cold water (gentle cycle / hand wash)",
        "Turn garment inside out when drying in the shade",
        "Avoid bleach and harsh detergents",
        "Iron on medium heat from the inside out",
      ],
    },
    sizeGuide: {
      heading: "Size guide",
      unitNote: "All measurements in centimeters (cm)",
      modelReference: "Model is 176 cm / 67 kg, wearing size M",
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
    policy: {
      breadcrumbCurrent: "Shipping & Exchange",
      heading: "Shipping & Exchange",
      intro:
        "We keep shipping and size exchanges clear, calm, and straightforward so you can order with confidence.",
      shipping: {
        eyebrow: "01 — Shipping",
        title: "Dispatch & Packaging",
        summary:
          "Orders ship Monday–Saturday. Confirmed orders placed before 15:00 WIB are processed the same day.",
        points: [
          "Orders placed after 15:00 WIB, or on Sundays / public holidays, ship on the next business day.",
          "Every piece is folded neatly and packed securely for delivery across Indonesia.",
          "Tracking details are shared directly via WhatsApp once your parcel is handed to the courier.",
        ],
      },
      exchange: {
        eyebrow: "02 — Size Exchange",
        title: "7-Day Size Exchange Guarantee",
        summary:
          "You may request a size exchange within 7 days of receiving your parcel.",
        points: [
          "Items must be unworn and unwashed.",
          "Garments must be clean and free of perfume or other scents.",
          "Woven labels and the original cotton paper hangtag must remain fully attached.",
          "Exchange shipping fees are borne by the buyer — free two-way shipping applies for any production defect or wrong item sent by SOVLO.",
        ],
      },
      helpHeading: "Need help with shipping or sizing?",
      helpBody:
        "Message our team directly on WhatsApp for stock availability, parcel tracking, or size exchange assistance.",
      helpCta: "Contact via WhatsApp",
      waPolicyHelp:
        "Hello SOVLO, I would like to ask about shipping / size exchange.",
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
