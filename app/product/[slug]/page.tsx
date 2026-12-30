import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import { getCategory } from "@/lib/categories";
import ProductDetail from "@/components/ProductDetail";
import { firstTrustedProductPhoto, listProductPhotos, listTrustedProductPhotos } from "@/lib/product-photos";
import { BRAND_AR, DEFAULT_OG_IMAGE, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  return pageMetadata({
    title: `تصنيع ${p.ar} — يونيفورم وزي موحد في مصر | ${BRAND_AR}`,
    absoluteTitle: true,
    description: p.descAr,
    path: `/product/${p.slug}`,
    image: firstTrustedProductPhoto(p.slug) ?? DEFAULT_OG_IMAGE
  });
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  const section = getCategory(product.section);
  const photos = listProductPhotos(product.slug).slice(0, 4);
  const trustedPhotos = listTrustedProductPhotos(product.slug).slice(0, 4);
  const images = (trustedPhotos.length ? trustedPhotos : ["/logo/logo.png"]).map((src) => `${SITE}${src}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.ar,
    alternateName: product.en,
    description: product.descAr,
    url: `${SITE}/product/${product.slug}`,
    ...(section ? { category: section.ar } : {}),
    image: images,
    brand: {
      "@type": "Brand",
      name: BRAND_AR
    },
    manufacturer: {
      "@type": "Organization",
      name: BRAND_AR,
      url: SITE
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <ProductDetail product={product} photos={photos} />
    </>
  );
}
