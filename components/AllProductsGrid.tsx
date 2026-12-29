"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import WatermarkImage from "@/components/WatermarkImage";
import { getStudioCaption } from "@/lib/studio-descriptions";
import { Category } from "@/lib/categories";

export default function AllProductsGrid({
  data
}: {
  data: { category: Category; photos: string[] }[];
}) {
  const { lang } = useLang();
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const totalPhotos = data.reduce((sum, d) => sum + d.photos.length, 0);

  const visible = useMemo(() => {
    if (selectedSlug === "all") return data;
    return data.filter((d) => d.category.slug === selectedSlug);
  }, [data, selectedSlug]);

  return (
    <>
      <section className="relative py-14 sm:py-20 bg-ink fabric-texture overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="glass-navy rounded-3xl p-6 sm:p-9 max-w-3xl fc-hero-enter">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-[11px] tracking-widest2 font-bold text-goldLight mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
              FIRST CLASS FOR UNIFORM
            </span>
            <h1 className="font-display font-bold text-white text-3xl sm:text-5xl">
              {lang === "ar" ? "كل المنتجات" : "All Products"}
            </h1>
            <hr className="stitch-gold w-20 my-5" />
            <p className="text-mist max-w-lg">
              {lang === "ar"
                ? `${totalPhotos} صورة عبر ${data.length} قسم`
                : `${totalPhotos} photos across ${data.length} categories`}
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Sticky frosted glass category filter bar */}
          <div className="glass-filter-bar sticky top-[4.5rem] z-30 mb-10 rounded-2xl p-3 sm:p-3.5">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedSlug("all")}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  selectedSlug === "all"
                    ? "bg-ink text-goldLight shadow-sm"
                    : "bg-white/85 border border-line text-steel hover:text-ink hover:border-gold/50"
                }`}
              >
                {lang === "ar" ? `الكل (${totalPhotos})` : `All (${totalPhotos})`}
              </button>
              {data.map(({ category, photos }) => {
                const active = selectedSlug === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setSelectedSlug(category.slug)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? "bg-ink text-goldLight shadow-sm"
                        : "bg-white/85 border border-line text-steel hover:text-ink hover:border-gold/50"
                    }`}
                  >
                    {lang === "ar" ? category.ar : category.en} ({photos.length})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-16">
            {visible.map(({ category, photos }) => {
              const name = lang === "ar" ? category.ar : category.en;
              return (
                <div key={category.slug}>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-dashed border-gold/45">
                    <h2 className="font-display font-bold text-xl text-ink">{name}</h2>
                    <Link
                      href={`/sections/${category.slug}`}
                      className="group inline-flex items-center gap-1.5 text-royal text-sm font-bold hover:text-ink transition-colors"
                    >
                      <span>{lang === "ar" ? "عرض القسم" : "View section"}</span>
                      <span aria-hidden className="fc-arrow">{lang === "ar" ? "←" : "→"}</span>
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                    {photos.map((src, i) => (
                      <WatermarkImage
                        key={src}
                        src={src}
                        alt={`${name} - فرست كلاس لليونيفورم - موديل ${i + 1}`}
                        fallbackLabel={name}
                        categorySlug={category.slug}
                        caption={getStudioCaption(src, lang)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
