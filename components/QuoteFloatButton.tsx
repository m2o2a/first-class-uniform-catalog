"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/lang-context";

export default function QuoteFloatButton() {
  const { lang } = useLang();
  const pathname = usePathname();
  if (["/", "/quote", "/cart", "/account"].includes(pathname)) return null;

  return (
    <Link
      href="/quote"
      aria-label={lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}
      className="fc-quote-float fixed bottom-4 start-4 sm:bottom-5 sm:start-5 z-50 rounded-full"
    >
      <span className="fc-quote-btn flex items-center gap-1.5 sm:gap-2 rounded-full px-4 py-2.5 sm:px-5 sm:py-3">
        <span className="text-xs font-bold whitespace-nowrap">
          {lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}
        </span>
        <span aria-hidden className="fc-arrow text-xs font-bold">
          {lang === "ar" ? "←" : "→"}
        </span>
      </span>
    </Link>
  );
}
