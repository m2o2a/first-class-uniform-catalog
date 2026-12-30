"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/lang-context";
import PageBanner from "@/components/PageBanner";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/lib/categories";

type FilterKind = "all" | "sector" | "product";

export default function SectionsGrid({
  previewPhotos
}: {
  previewPhotos?: Record<string, string[]>;
}) {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<FilterKind>("all");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return categories.filter((c) => {
      if (kind === "sector" && c.kind === "product") return false;
      if (kind === "product" && c.kind !== "product") return false;
      if (!query) return true;
      return [c.ar, c.en, c.descAr, c.descEn].some((s) => s.toLowerCase().includes(query));
    });
  }, [q, kind]);

  const tabs: { id: FilterKind; ar: string; en: string }[] = [
    { id: "all", ar: "الكل", en: "All" },
    { id: "sector", ar: "المجالات", en: "Sectors" },
    { id: "product", ar: "الأصناف", en: "Products" }
  ];

  return (
    <>
      <PageBanner eyebrow={t.sectionsPage.eyebrow} title={t.sectionsPage.title} sub={t.sectionsPage.sub} />

      <section className="py-10 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Sticky frosted glass filter bar */}
          <div className="glass-filter-bar sticky top-[4.5rem] z-30 mb-10 rounded-2xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-4 text-steel"
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={lang === "ar" ? "دور على قسم (أمن، مطاعم، مصانع...)" : "Search sections..."}
                className="w-full rounded-full border border-line bg-white/90 ps-10 pe-9 py-2.5 text-sm text-ink placeholder:text-steel/70 focus:border-gold focus:bg-white focus:outline-none transition-colors"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  aria-label={lang === "ar" ? "مسح البحث" : "Clear search"}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-steel hover:text-ink text-xs font-bold p-1"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-white/80 border border-line p-1">
                {tabs.map((tab) => {
                  const active = kind === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setKind(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? "bg-ink text-goldLight shadow-sm"
                          : "text-steel hover:text-ink"
                      }`}
                    >
                      {lang === "ar" ? tab.ar : tab.en}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/85 px-3 py-1.5 text-xs font-bold text-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
                {lang === "ar" ? `${filtered.length} قسم` : `${filtered.length} sections`}
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-paper p-10 text-center">
              <p className="text-steel text-sm">
                {lang === "ar" ? "مفيش قسم مطابق للبحث." : "No matching sections."}
              </p>
            </div>
          ) : (
            <>
              {[
                { title: lang === "ar" ? "المجالات" : "Sectors", sub: lang === "ar" ? "اختار مجال شغلك" : "Pick your industry", list: filtered.filter((c) => c.kind !== "product") },
                { title: lang === "ar" ? "الأصناف" : "Products", sub: lang === "ar" ? "اختار نوع القطعة" : "Pick a garment type", list: filtered.filter((c) => c.kind === "product") }
              ]
                .filter((g) => g.list.length)
                .map((g) => (
                  <div key={g.title} className="mb-14 last:mb-0">
                    <div className="flex items-end justify-between mb-6 pb-3 border-b border-dashed border-gold/45">
                      <h2 className="font-display font-bold text-2xl text-ink">{g.title}</h2>
                      <p className="text-steel text-sm font-medium">{g.sub} · {g.list.length}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                      {g.list.map((c, i) => (
                        <CategoryCard key={c.slug} category={c} index={i} photos={previewPhotos?.[c.slug]} />
                      ))}
                    </div>
                  </div>
                ))}
            </>
          )}
        </div>
      </section>
    </>
  );
}
