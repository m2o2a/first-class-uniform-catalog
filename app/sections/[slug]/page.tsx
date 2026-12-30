import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/categories";
import CategoryDetail from "@/components/CategoryDetail";
import SectionProducts from "@/components/SectionProducts";
import { getDetail } from "@/lib/category-details";
import { firstTrustedCategoryPhoto, listCategoryPhotos, listTrustedCategoryPhotos } from "@/lib/product-photos";
import { getSectionSeo } from "@/lib/section-seo";
import type { Metadata } from "next";
import { BRAND_AR, DEFAULT_OG_IMAGE, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCategory(params.slug);
  if (!c) return {};
  const d = getDetail(c.slug);
  const seo = getSectionSeo(c.slug);
  const title = seo ? `${seo.title} | ${BRAND_AR}` : `${c.ar} — ${c.descAr} | ${BRAND_AR}`;
  const description = seo?.description || d?.about || c.descAr;
  // Absolute title: app/sections/layout.tsx sets its own title, which stops
  // the root template from applying here, so the brand is added once, explicitly.
  return pageMetadata({
    title,
    absoluteTitle: true,
    description,
    path: `/sections/${c.slug}`,
    image: firstTrustedCategoryPhoto(c.slug) ?? DEFAULT_OG_IMAGE
  });
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategory(params.slug);
  if (!category) notFound();
  const detail = getDetail(category.slug);
  const seo = getSectionSeo(category.slug);
  const photos = listCategoryPhotos(category.slug);
  const trustedPhotos = listTrustedCategoryPhotos(category.slug);
  const images = (trustedPhotos.length ? trustedPhotos.slice(0, 4) : ["/logo/logo.png"]).map((src) => `${SITE}${src}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: seo?.h1 || category.ar,
    alternateName: category.en,
    description: seo?.description || detail?.about || category.descAr,
    category: category.ar,
    url: `${SITE}/sections/${category.slug}`,
    image: images,
    ...(detail?.fabric ? { material: detail.fabric } : {}),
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
      <CategoryDetail category={category} photos={photos} detail={detail} h1Ar={seo?.h1} />
      <SectionProducts section={category.slug} />
    </>
  );
}
