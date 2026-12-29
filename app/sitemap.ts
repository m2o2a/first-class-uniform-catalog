import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";
import { firstTrustedCategoryPhoto, firstTrustedProductPhoto } from "@/lib/product-photos";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/sections", "/all-products", "/design", "/quote", "/guide", "/news", "/projects", "/clients", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => {
      const first = firstTrustedCategoryPhoto(c.slug);
      return {
        url: `${SITE}/sections/${c.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        ...(first ? { images: [`${SITE}${first}`] } : {})
      };
    }),
    ...products.map((p) => {
      const first = firstTrustedProductPhoto(p.slug);
      return {
        url: `${SITE}/product/${p.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
        ...(first ? { images: [`${SITE}${first}`] } : {})
      };
    })
  ];
}
