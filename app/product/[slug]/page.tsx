import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
import { BRAND_AR, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.ar} | ${BRAND_AR}`,
    absoluteTitle: true,
    description: p.descAr,
    path: `/product/${p.slug}`,
    image: `/products/${p.section}/1.jpg`
  });
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

function countPhotos(section: string) {
  try {
    return fs.readdirSync(path.join(process.cwd(), "public", "products", section)).filter((f) => /^\d+\.jpg$/.test(f)).length;
  } catch {
    return 0;
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  const photos = Math.max(2, countPhotos(product.section));
  const url = `${SITE}/product/${product.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.ar,
      description: product.descAr,
      url,
      image: Array.from({ length: Math.min(photos, 4) }, (_, i) => `${SITE}/products/${product.section}/${i + 1}.jpg`),
      brand: { "@type": "Brand", name: BRAND_AR },
      category: "Uniforms"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE },
        { "@type": "ListItem", position: 2, name: "كل المنتجات", item: `${SITE}/all-products` },
        { "@type": "ListItem", position: 3, name: product.ar, item: url }
      ]
    }
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} photoCount={photos} />
    </>
  );
}
