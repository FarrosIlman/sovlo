import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/sovlo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sovlo.id").replace(/\/+$/, "");
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/kebijakan`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...PRODUCTS.map((product) => ({
      url: `${siteUrl}/koleksi/${product.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
