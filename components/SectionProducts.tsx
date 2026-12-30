"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { productsInSection } from "@/lib/products";
import Reveal from "@/components/Reveal";

export default function SectionProducts({ section }: { section: string }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const list = productsInSection(section);
  if (!list.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-dashed border-gold/45">
        <h2 className="text-xl font-display font-bold text-ink">
          {ar ? "منتجاتنا في القسم ده" : "Our products in this category"}
        </h2>
        <span className="text-xs font-bold text-steel">
          {ar ? `${list.length} منتج` : `${list.length} products`}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} delayMs={i * 55}>
            <Link
              href={`/product/${p.slug}`}
              className="group glass-tile flex flex-col justify-between h-full rounded-2xl p-5"
            >
              <div>
                <p className="font-display font-bold text-ink text-lg group-hover:text-royal transition-colors">
                  {ar ? p.ar : p.en}
                </p>
                <p className="text-steel text-sm mt-2 leading-6 line-clamp-3">
                  {ar ? p.descAr : p.descEn}
                </p>
              </div>
              <p className="inline-flex items-center gap-1.5 text-royal text-sm font-bold mt-4 pt-3 border-t border-dashed border-gold/35">
                <span>{ar ? "التفاصيل والمقاسات" : "Details & sizes"}</span>
                <span aria-hidden className="fc-arrow text-gold">{ar ? "←" : "→"}</span>
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
