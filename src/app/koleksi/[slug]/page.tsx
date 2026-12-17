import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductDetailView } from "@/components/ProductDetailView";
import { IMAGES } from "@/data/images";
import { PRODUCTS, getProductBySlug } from "@/data/sovlo";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "SOVLO | Koleksi",
    };
  }

  const imageUrl = IMAGES.products[product.id] ?? "/images/og-sovlo.png";

  return {
    title: `${product.name} (${product.color}) — SOVLO`,
    description: `${product.name} warna ${product.color}. ${product.description}.`,
    openGraph: {
      title: `${product.name} (${product.color}) — SOVLO`,
      description: `${product.name} warna ${product.color}. ${product.description}.`,
      images: [
        {
          url: imageUrl,
          width: 864,
          height: 1152,
          alt: product.imageAlt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <ProductDetailView product={product} />
      <Footer />
    </>
  );
}
