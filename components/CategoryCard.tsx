"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/lang-context";
import { Category } from "@/lib/categories";
import Reveal from "@/components/Reveal";

const gradients = [
  "from-royal to-ink",
  "from-navy to-ink",
  "from-ink to-royal",
  "from-royal/90 to-navy"
];

export default function CategoryCard({
  category,
  index,
  photos: initialPhotos
}: {
  category: Category;
  index: number;
  photos?: string[];
}) {
  const { lang } = useLang();
  const gradient = gradients[index % gradients.length];
  const [photos, setPhotos] = useState<string[]>(() => initialPhotos ?? []);
  const [cur, setCur] = useState(0);
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: "-10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (photos.length < 2 || !inView) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      iv = setInterval(() => setCur((c) => (c + 1) % photos.length), 3600);
    }, (index % 6) * 450);
    return () => {
      clearTimeout(start);
      if (iv) clearInterval(iv);
    };
  }, [photos.length, index, inView]);

  const drop = (src: string) => {
    setPhotos((p) => p.filter((x) => x !== src));
    setCur(0);
  };
  const shown = photos.length ? photos[cur % photos.length] : null;

  return (
    <Reveal delayMs={(index % 6) * 45}>
      <div ref={cardRef}>
        <Link
          href={`/sections/${category.slug}`}
          className="group glass-card-surface relative flex flex-col overflow-hidden rounded-2xl border border-line shadow-sm"
        >
          {shown ? (
            <>
              {/* Sharp, 100% uncovered garment photo frame */}
              <div className="relative aspect-square w-full bg-[#F6F6F4] overflow-hidden">
                <Image
                  key={shown}
                  src={shown}
                  alt={
                    lang === "ar"
                      ? `${category.ar} — ${category.descAr} | فرست كلاس لليونيفورم`
                      : `${category.en} — ${category.descEn} | First Class For Uniform`
                  }
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 33vw"
                  className="object-contain p-2 fc-photo-zoom"
                  onError={() => drop(shown)}
                />
                {shown.startsWith("/ai/") && (
                  <span className="absolute top-2.5 start-2.5 z-10 rounded-full bg-ink/85 border border-gold/30 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                    {lang === "ar" ? "صورة توضيحية" : "Illustrative image"}
                  </span>
                )}
              </div>

              {/* Frosted glass footer strip — activates sheen & gold stitch border on hover */}
              <div className="glass-footer-band px-4 py-3.5 flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <h3 className="text-ink font-display font-bold text-base sm:text-lg leading-snug truncate group-hover:text-royal transition-colors">
                    {lang === "ar" ? category.ar : category.en}
                  </h3>
                  <p className="text-steel text-xs sm:text-sm mt-0.5 truncate">
                    {lang === "ar" ? category.descAr : category.descEn}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="fc-arrow shrink-0 text-gold font-bold text-sm"
                >
                  {lang === "ar" ? "←" : "→"}
                </span>
              </div>
            </>
          ) : (
            <div className="relative aspect-square w-full overflow-hidden">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient} fabric-texture opacity-95 fc-photo-zoom`}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pb-16 px-4 pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-white/15 border border-gold/40 flex items-center justify-center shadow-lg">
                  <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                    <Image src="/logo/logo-mark.png" alt="" width={30} height={30} />
                  </span>
                </div>
                <span className="mt-3 rounded-full border border-gold/35 bg-ink/50 px-3 py-1 text-[10px] font-semibold text-goldLight">
                  {lang === "ar" ? "صور المصنع قريبًا" : "Photos coming soon"}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-4">
                <h3 className="text-white font-display font-bold text-base leading-tight">
                  {lang === "ar" ? category.ar : category.en}
                </h3>
                <p className="text-mist text-xs mt-1">
                  {lang === "ar" ? category.descAr : category.descEn}
                </p>
              </div>
            </div>
          )}
        </Link>
      </div>
    </Reveal>
  );
}
