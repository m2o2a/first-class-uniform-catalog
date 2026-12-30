"use client";

import Reveal from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl mx-auto text-center mb-12 px-4">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] tracking-widest2 font-bold mb-4 ${
          dark
            ? "border-gold/35 bg-gold/10 text-goldLight"
            : "border-gold/40 bg-paper text-royal shadow-sm"
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
        {eyebrow.toUpperCase()}
      </span>
      <h2
        className={`font-display font-bold text-3xl sm:text-4xl md:text-[2.65rem] leading-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-3 text-sm sm:text-base leading-7 ${dark ? "text-mist" : "text-steel"}`}>
          {sub}
        </p>
      )}
      {/* Tailored saddle-stitch seam ornament */}
      <div className="flex items-center justify-center gap-2.5 mt-6" aria-hidden>
        <span className={`w-12 border-t-2 border-dashed ${dark ? "border-gold/45" : "border-gold/60"}`} />
        <span className="w-2 h-2 rotate-45 bg-gold" />
        <span className={`w-12 border-t-2 border-dashed ${dark ? "border-gold/45" : "border-gold/60"}`} />
      </div>
    </Reveal>
  );
}
