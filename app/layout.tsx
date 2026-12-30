import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { LangProvider } from "@/lib/lang-context";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import QuoteFloatButton from "@/components/QuoteFloatButton";
import MetaPixel from "@/components/MetaPixel";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { SITE, instagramUrl } from "@/lib/site";
import { phones, landline, mapsLink, whatsappLink, facebookUrl } from "@/lib/contact";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "تصنيع يونيفورم وزي موحد في مصر | فرست كلاس لليونيفورم",
    template: "%s | فرست كلاس لليونيفورم"
  },
  description:
    "مصنع فرست كلاس لتصنيع اليونيفورم والزي الموحد في مصر منذ 2009 — يونيفورم أمن، مطاعم، مستشفيات، فنادق، مصانع، مدارس وشركات بتطريز اللوجو. اطلب عرض سعر أو عينة.",
  keywords: [
    "يونيفورم",
    "زي موحد",
    "تصنيع يونيفورم",
    "مصنع يونيفورم في مصر",
    "يونيفورم أمن",
    "يونيفورم مطاعم",
    "يونيفورم مستشفيات",
    "يونيفورم فنادق",
    "يونيفورم مصانع",
    "يونيفورم مدارس",
    "يونيفورم شركات",
    "تطريز لوجو يونيفورم"
  ],
  // No canonical or og:url here: they would be inherited by every page that
  // lacks its own and point it at the home page. Each page sets them via
  // pageMetadata() in lib/seo.ts.
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "فرست كلاس لليونيفورم",
    title: "تصنيع يونيفورم وزي موحد في مصر | فرست كلاس لليونيفورم",
    description:
      "مصنع فرست كلاس لتصنيع اليونيفورم والزي الموحد في مصر منذ 2009 — يونيفورم أمن، مطاعم، مستشفيات، فنادق، مصانع، مدارس وشركات بتطريز اللوجو.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "تصنيع يونيفورم وزي موحد في مصر | فرست كلاس لليونيفورم"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "تصنيع يونيفورم وزي موحد في مصر | فرست كلاس لليونيفورم",
    description:
      "مصنع فرست كلاس لتصنيع اليونيفورم والزي الموحد في مصر منذ 2009 — يونيفورم أمن، مطاعم، مستشفيات، فنادق، مصانع، مدارس وشركات بتطريز اللوجو.",
    images: [DEFAULT_OG_IMAGE]
  },
  robots: { index: true, follow: true },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
};

const sameAsLinks = [facebookUrl, instagramUrl].filter((u): u is string => !!u);

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#localbusiness`,
  name: "فرست كلاس لليونيفورم",
  alternateName: "First Class For Uniform",
  url: SITE,
  logo: `${SITE}/logo/logo.png`,
  image: `${SITE}/logo/logo.png`,
  description:
    "مصنع لتصنيع اليونيفورم والزي الموحد في مصر منذ 2009 لقطاعات الأمن والمطاعم والمستشفيات والفنادق والمصانع والمدارس والشركات بتطريز الشعار.",
  foundingDate: "2009",
  telephone: `+2${phones[0]}`,
  hasMap: mapsLink,
  ...(sameAsLinks.length ? { sameAs: sameAsLinks } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "شبرا الخيمة",
    addressRegion: "القليوبية",
    addressCountry: "EG"
  },
  areaServed: {
    "@type": "Country",
    name: "Egypt"
  },
  contactPoint: [
    ...phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: `+2${p}`,
      contactType: "sales",
      areaServed: "EG",
      availableLanguage: ["Arabic", "English"]
    })),
    {
      "@type": "ContactPoint",
      telephone: `+2${landline}`,
      contactType: "customer service",
      areaServed: "EG",
      availableLanguage: ["Arabic", "English"]
    },
    {
      "@type": "ContactPoint",
      url: whatsappLink(),
      contactType: "sales",
      areaServed: "EG",
      availableLanguage: ["Arabic", "English"]
    }
  ]
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1224"
};

const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-arabic antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
        <LangProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
            <QuoteFloatButton />
          </CartProvider>
        </LangProvider>
        <Analytics />
        <SpeedInsights />
        <MetaPixel />
        {clarityId && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarityId}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
