"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useLang } from "@/lib/lang-context";
import Reveal from "@/components/Reveal";

const ProductCustomizer = dynamic(() => import("@/components/ProductCustomizer"), { ssr: false });
const ProductModal = dynamic(() => import("@/components/ProductModal"), { ssr: false });

export default function WatermarkImage({
  src,
  alt,
  fallbackLabel,
  categorySlug: explicitCategorySlug,
  caption,
  customizable = true
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
  categorySlug?: string;
  caption?: string;
  customizable?: boolean;
}) {
  const { lang } = useLang();
  const [errored, setErrored] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const categorySlug = explicitCategorySlug || (src.startsWith("/products/") ? src.split("/")[2] || "" : "");
  const isAi = src.startsWith("/ai/");

  if (errored) {
    return (
      <div className="aspect-square rounded-2xl bg-paper border border-line flex flex-col items-center justify-center gap-2.5 p-4 text-center overflow-hidden">
        <span className="w-11 h-11 rounded-full bg-white border border-line flex items-center justify-center shadow-sm">
          <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={28} height={28} />
        </span>
        <span className="text-ink/80 font-display font-bold text-xs">{fallbackLabel}</span>
        <span className="text-steel text-[11px]">
          {lang === "ar" ? "الصورة متاحة عند الطلب" : "Photo available on request"}
        </span>
      </div>
    );
  }

  return (
    <>
      <Reveal className="h-full">
        <figure className="group glass-card-surface h-full flex flex-col rounded-2xl overflow-hidden border border-line shadow-sm">
          {/* Sharp, 100% uncovered garment photo frame — zero overlays obscuring the garment */}
          <div
            role="button"
            tabIndex={0}
            aria-label={alt}
            onClick={() => setModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalOpen(true);
              }
            }}
            className="relative aspect-square w-full bg-[#F6F6F4] overflow-hidden cursor-pointer"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 33vw"
              className="object-contain p-1.5 sm:p-2 fc-photo-zoom"
              onError={() => setErrored(true)}
            />
            {isAi ? (
              <div className="absolute top-2.5 start-2.5 z-10 pointer-events-none">
                <span className="inline-block rounded-full bg-ink/85 border border-gold/30 text-white text-[10px] font-semibold px-2.5 py-0.5 shadow-sm">
                  {lang === "ar" ? "صورة توضيحية" : "Illustrative image"}
                </span>
              </div>
            ) : (
              /* Subtle corner crest on authentic studio photos */
              <div className="absolute bottom-2 end-2 opacity-85 z-10 pointer-events-none">
                <span className="block rounded-full bg-white/90 p-0.5 shadow-sm ring-1 ring-line">
                  <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={22} height={22} />
                </span>
              </div>
            )}
          </div>

          {/* Frosted glass action + caption dock below the garment photo */}
          <div className="glass-footer-band flex-1 flex flex-col justify-between gap-3 p-3.5 sm:p-4">
            {caption && (
              <figcaption className="text-xs sm:text-[13px] leading-6 text-steel">
                {caption}
              </figcaption>
            )}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="flex-1 rounded-full bg-ink text-white text-xs font-bold px-3.5 py-2 hover:bg-royal transition-colors shadow-sm"
              >
                {lang === "ar" ? "اطلب" : "Order"}
              </button>
              {customizable && (
                <button
                  type="button"
                  onClick={() => setCustomizerOpen(true)}
                  className="flex-1 rounded-full border border-ink/20 bg-white text-ink text-xs font-bold px-3.5 py-2 hover:border-gold hover:bg-paper transition-colors"
                >
                  {lang === "ar" ? "خصّص" : "Customize"}
                </button>
              )}
            </div>
          </div>
        </figure>
      </Reveal>

      {modalOpen && (
        <ProductModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          src={src}
          name={fallbackLabel}
          categorySlug={categorySlug}
          onCustomize={() => setCustomizerOpen(true)}
        />
      )}
      {customizable && customizerOpen && (
        <ProductCustomizer
          src={src}
          productName={fallbackLabel}
          open={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
        />
      )}
    </>
  );
}
