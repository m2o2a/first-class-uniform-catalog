"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { phones, landline, telLink, whatsappLink, mapsLink, facebookUrl } from "@/lib/contact";
import { instagramUrl } from "@/lib/site";
import { isMetaPixelEnabled } from "@/lib/meta-pixel";

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="relative bg-ink fabric-texture text-white overflow-hidden">
      <hr className="stitch-gold relative z-10" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-9 h-9 rounded-full bg-white ring-1 ring-gold/50 flex items-center justify-center shadow-sm"><Image src="/logo/logo-mark.png" alt="First Class" width={30} height={30} /></span>
            <span className="font-display font-bold tracking-wide">FIRST CLASS FOR UNIFORM</span>
          </div>
          <p className="text-mist text-sm max-w-sm leading-7">
            {lang === "ar"
              ? "تصنيع يونيفورم وزي موحد لكل قطاع في مصر منذ 2009."
              : "Uniform manufacturing for every sector in Egypt since 2009."}
          </p>
          <p className="text-white/60 text-xs mt-3">
            {lang === "ar" ? "شبرا الخيمة، القليوبية — مصر" : "Shubra El-Kheima, Qalyubia — Egypt"}
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 text-gold font-bold mb-3">
            {lang === "ar" ? "روابط سريعة" : "QUICK LINKS"}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { href: "/sections", label: t.nav.sections },
              { href: "/all-products", label: t.nav.allProducts },
              { href: "/quote", label: t.nav.quote },
              { href: "/projects", label: t.nav.projects },
              { href: "/clients", label: t.nav.clients },
              { href: "/contact", label: t.nav.contact }
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-mist hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 text-gold font-bold mb-3">
            {t.contact.phones.toUpperCase()}
          </h4>
          <ul className="space-y-2 text-sm mb-5">
            {phones.map((p) => (
              <li key={p}>
                <a href={telLink(p)} dir="ltr" className="text-mist hover:text-white transition-colors">
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a href={telLink(landline)} dir="ltr" className="text-mist hover:text-white transition-colors">
                {landline}
              </a>
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-white text-ink text-sm font-semibold px-5 py-2.5 hover:bg-mist hover:scale-105 transition-all"
          >
            {t.contact.whatsapp}
          </a>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 text-sm text-mist hover:text-white transition-colors"
          >
            📍 {lang === "ar" ? "موقع المصنع على الخريطة" : "Factory location on map"}
          </a>
          {facebookUrl && (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-2 text-sm text-mist hover:text-goldLight transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.36v3.2h2.79V21h3.35z" />
              </svg>
              <span>{lang === "ar" ? "صفحتنا على فيسبوك" : "Facebook page"}</span>
            </a>
          )}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex items-center gap-2 text-sm text-mist hover:text-goldLight transition-colors"
            >
              <span aria-hidden>📷</span>
              <span>{lang === "ar" ? "حسابنا على إنستجرام" : "Instagram"}</span>
            </a>
          )}
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10 pt-5 pb-24 sm:pb-6 px-4 text-center text-xs text-mist space-y-2">
        <p>© {new Date().getFullYear()} First Class For Uniform — {t.footer.rights}</p>
        {isMetaPixelEnabled && (
          <p className="text-mist/80 max-w-2xl mx-auto leading-6">
            {lang === "ar"
              ? "ملاحظة خصوصية: يستخدم الموقع Meta Pixel لقياس الزيارات ونقرات واتساب وطلبات عروض الأسعار دون إرسال أسماء أو أرقام هواتف أو بيانات شخصية."
              : "Privacy note: This site uses Meta Pixel to measure page visits, WhatsApp clicks, and quote requests without sending personal names, phone numbers, or contact details."}
          </p>
        )}
      </div>
    </footer>
  );
}
