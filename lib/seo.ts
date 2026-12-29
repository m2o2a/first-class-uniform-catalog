import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const BRAND_AR = "فرست كلاس لليونيفورم";
export const DEFAULT_OG_IMAGE = "/og-share.png";

// Per-page metadata: its own title, description, canonical, Open Graph, and Twitter card.
// Child metadata replaces the parent's openGraph object entirely, so every
// page builds a complete one here instead of relying on the root layout.
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${BRAND_AR}`;
  const ogImage =
    image === DEFAULT_OG_IMAGE
      ? { url: image, width: 1200, height: 630, alt: fullTitle }
      : { url: image, alt: fullTitle };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: BRAND_AR,
      title: fullTitle,
      description,
      url,
      images: [ogImage]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
    }
  };
}
