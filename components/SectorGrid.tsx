"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { sectors } from "@/lib/sectors";
import Reveal from "@/components/Reveal";

export default function SectorGrid({
  compact = false,
  dark = false
}: {
  compact?: boolean;
  dark?: boolean;
}) {
  const { t, lang } = useLang();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {sectors.map((s, i) => (
        <Reveal key={s.key} delayMs={i * 40}>
          <Link
            href="/projects"
            className={`group relative rounded-2xl p-5 flex flex-col justify-between h-32 overflow-hidden ${
              dark ? "glass-tile-dark" : "glass-tile"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-bold tracking-widest2 ${dark ? "text-goldLight" : "text-royal"}`}>
                {s.count}
              </span>
              <span aria-hidden className="fc-arrow text-gold text-xs font-bold">
                {lang === "ar" ? "←" : "→"}
              </span>
            </div>
            <span
              className={`font-display font-bold text-sm sm:text-base leading-tight ${
                dark ? "text-white" : "text-ink"
              }`}
            >
              {t.sectorNames[s.key]}
            </span>
            <span
              aria-hidden
              className={`absolute bottom-0 inset-x-5 border-t border-dashed ${
                dark ? "border-gold/30" : "border-gold/40"
              }`}
            />
          </Link>
        </Reveal>
      ))}
      {!compact && (
        <Reveal delayMs={sectors.length * 40}>
          <Link
            href="/contact"
            className="rounded-2xl border border-gold/45 bg-ink text-white p-5 flex flex-col justify-center items-center h-32 text-center hover:bg-royal transition-colors shadow-md"
          >
            <span className="font-display font-bold text-sm">
              {lang === "ar" ? "قطاعك مش موجود؟ كلمنا" : "Sector not listed? Talk to us"}
            </span>
          </Link>
        </Reveal>
      )}
    </div>
  );
}
