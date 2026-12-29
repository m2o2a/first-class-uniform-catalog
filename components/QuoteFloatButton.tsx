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
      className="fixed bottom-4 start-4 sm:bottom-5 sm:start-5 z-50 flex items-center gap-1.5 sm:gap-2 rounded-full bg-gold text-ink shadow-lg shadow-black/25 px-4 py-2.5 sm:px-5 sm:py-3 hover:opacity-95 transition-all"
    >
      <span className="text-xs font-bold whitespace-nowrap">
        {lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}
      </span>
    </Link>
  );
}
