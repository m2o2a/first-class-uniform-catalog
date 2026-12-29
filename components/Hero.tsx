"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

const stack = [
  {
    src: "/studio-enhanced/chef-2.jpg",
    altAr: "جاكت شيف أبيض بتطريز وتفصيل فرست كلاس لليونيفورم في مصر",
    altEn: "White chef jacket manufactured by First Class For Uniform in Egypt",
    cls: "top-0 end-[6%] w-[47%] rotate-[3.5deg] z-20",
    delayMs: 220,
    floatDelay: "0s"
  },
  {
    src: "/studio-enhanced/hi-vis-1.jpg",
    altAr: "جاكت سلامة عالي الوضوح بشرائط عاكسة من تصنيع فرست كلاس لليونيفورم",
    altEn: "High-visibility safety jacket with reflective strips by First Class For Uniform",
    cls: "top-[19%] start-0 w-[43%] -rotate-[5deg] z-10",
    delayMs: 340,
    floatDelay: "1.1s"
  },
  {
    src: "/studio-enhanced/jackets-1.jpg",
    altAr: "جاكت عمل ميداني يونيفورم من تصنيع فرست كلاس لليونيفورم",
    altEn: "Field workwear uniform jacket manufactured by First Class For Uniform",
    cls: "bottom-0 end-[20%] w-[45%] rotate-[-1.5deg] z-30",
    delayMs: 460,
    floatDelay: "2.2s"
  }
];

function LayeredPhotos({ lang }: { lang: "ar" | "en" }) {
  return (
    <div className="relative w-full aspect-[5/4] max-w-[560px] mx-auto">
      {/* Subtle gold stitched tailor frame behind the garment cards (never overlaps photos) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 rounded-3xl border border-dashed border-gold/25"
      />

      {stack.map((p, i) => (
        <div
          key={p.src}
          className={`absolute ${p.cls} fc-hero-card-enter hover:z-40 transition-transform duration-500`}
          style={{ animationDelay: `${p.delayMs}ms` }}
        >
          <div
            className="fc-float-slow"
            style={{ animationDelay: p.floatDelay }}
          >
            {/* Sharp, 100% uncovered studio garment photo inside a crisp tailored mount */}
            <div className="group relative aspect-square rounded-2xl overflow-hidden border-2 border-white/95 ring-1 ring-gold/40 shadow-2xl shadow-black/50 bg-[#F6F6F4] transition-transform duration-500 hover:scale-[1.04]">
              <Image
                src={p.src}
                alt={lang === "ar" ? p.altAr : p.altEn}
                fill
                sizes="(max-width: 768px) 45vw, 260px"
                className="object-contain p-2.5 fc-photo-zoom"
                priority={i === 0}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Woven factory heritage seal */}
      <div
        className="fc-hero-enter absolute -bottom-2 start-[4%] z-40 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ink/90 text-goldLight text-xs font-bold px-4 py-2 shadow-xl shadow-black/45"
        style={{ animationDelay: "520ms" }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
        <span>SINCE 2009 · EGYPT</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section className="relative min-h-[78svh] flex items-center overflow-hidden bg-ink fabric-texture py-14 lg:py-20">
      {/* Subtle architectural navy/gold rim border at top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Frosted navy atelier hero glass panel with saddle-stitch accents */}
        <div className="glass-navy relative rounded-3xl p-6 sm:p-8 lg:p-10 text-center lg:text-start">
          {/* Corner stitch tack accents */}
          <span aria-hidden className="pointer-events-none absolute top-3 start-3 w-3 h-3 border-t-2 border-s-2 border-gold/60 rounded-ss-sm" />
          <span aria-hidden className="pointer-events-none absolute top-3 end-3 w-3 h-3 border-t-2 border-e-2 border-gold/60 rounded-se-sm" />
          <span aria-hidden className="pointer-events-none absolute bottom-3 start-3 w-3 h-3 border-b-2 border-s-2 border-gold/60 rounded-es-sm" />
          <span aria-hidden className="pointer-events-none absolute bottom-3 end-3 w-3 h-3 border-b-2 border-e-2 border-gold/60 rounded-ee-sm" />

          <div
            className="fc-hero-enter flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6"
            style={{ animationDelay: "0ms" }}
          >
            <span className="inline-flex rounded-2xl bg-white p-2 ring-1 ring-gold/40 shadow-lg shadow-black/30">
              <Image
                src="/logo/logo.png"
                alt={lang === "ar" ? "شعار فرست كلاس لتصنيع اليونيفورم في مصر" : "First Class For Uniform Egypt logo"}
                width={66}
                height={73}
                priority
              />
            </span>
            <div className="text-center lg:text-start">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-goldLight text-[11px] sm:text-xs tracking-widest2 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
                {t.hero.eyebrow.toUpperCase()}
              </p>
              <p className="text-mist/85 text-xs mt-1.5 font-medium">
                {lang === "ar" ? "مصنع شبرا الخيمة — تفصيل وتطريز للقطاعات" : "Shubra El-Kheima Factory — Cut, Sew & Embroidery"}
              </p>
            </div>
          </div>

          <h1
            className={`fc-hero-enter font-display font-bold text-white ${
              lang === "ar"
                ? "leading-[1.24] text-3xl sm:text-5xl md:text-[3.15rem]"
                : "leading-[1.06] text-4xl sm:text-5xl lg:text-[3.25rem]"
            }`}
            style={{ animationDelay: "90ms" }}
          >
            {t.hero.title1}
            <span className="block text-goldLight/95 text-lg sm:text-2xl mt-3 font-semibold">
              {t.hero.title2}
            </span>
          </h1>

          <hr
            className="fc-hero-enter stitch-gold w-24 mx-auto lg:mx-0 my-6"
            style={{ animationDelay: "160ms" }}
          />

          <p
            className="fc-hero-enter text-mist text-sm sm:text-base leading-7 mb-8 max-w-xl mx-auto lg:mx-0"
            style={{ animationDelay: "230ms" }}
          >
            {t.hero.tagline}
          </p>

          <div
            className="fc-hero-enter flex flex-wrap items-center justify-center lg:justify-start gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <Link
              href="/quote"
              className="fc-quote-btn inline-flex items-center gap-2.5 rounded-full font-bold text-sm sm:text-base px-8 py-3.5"
            >
              <span>{lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}</span>
              <span aria-hidden className="fc-arrow font-bold">{lang === "ar" ? "←" : "→"}</span>
            </Link>
            <Link
              href="/sections"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/12 hover:border-gold/50 text-sm font-semibold text-white px-5 py-3 transition-colors"
            >
              <span>{t.hero.browse}</span>
              <span aria-hidden className="fc-arrow text-goldLight">{lang === "ar" ? "←" : "→"}</span>
            </Link>
          </div>
        </div>

        <LayeredPhotos lang={lang} />
      </div>
    </section>
  );
}
