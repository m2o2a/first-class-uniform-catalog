"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import ProductCustomizer from "@/components/ProductCustomizer";
import ProductModal from "@/components/ProductModal";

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
      <div className="aspect-square rounded-xl bg-paper border border-line flex flex-col items-center justify-center gap-2.5 p-4 text-center overflow-hidden">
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
      <figure className="flex flex-col">
        <motion.div
          className="group relative aspect-square rounded-xl overflow-hidden border border-line bg-[#F6F6F4] cursor-pointer hover:border-royal/40 hover:shadow-md transition-all"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setModalOpen(true)}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={() => setErrored(true)}
          />
          {isAi ? (
            <div className="absolute top-2 start-2 z-10">
              <span className="inline-block rounded-full bg-ink/80 text-white text-[10px] font-semibold px-2.5 py-1 shadow">
                {lang === "ar" ? "صورة توضيحية" : "Illustrative image"}
              </span>
            </div>
          ) : (
            /* Elegant corner watermark — real logo, applied automatically to real studio product photos */
            <div className="absolute bottom-2 end-2 opacity-85 z-10">
              <span className="block rounded-full bg-white/85 p-0.5 shadow">
                <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={26} height={26} />
              </span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 p-2 flex items-end justify-start gap-1.5 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent pt-10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
            <span className="rounded-full bg-white/95 text-ink text-[11px] font-bold px-3 py-1.5 shadow-md">
              {lang === "ar" ? "اطلب" : "Order"}
            </span>
            {customizable && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCustomizerOpen(true);
                }}
                className="rounded-full bg-ink/80 text-white text-[11px] font-bold px-3 py-1.5 hover:bg-ink transition-colors shadow-md"
              >
                {lang === "ar" ? "خصّص" : "Customize"}
              </button>
            )}
          </div>
        </motion.div>
        {caption && (
          <figcaption className="mt-2 px-0.5 text-[11px] sm:text-xs leading-5 text-steel">
            {caption}
          </figcaption>
        )}
      </figure>

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        src={src}
        name={fallbackLabel}
        categorySlug={categorySlug}
        onCustomize={() => setCustomizerOpen(true)}
      />
      {customizable && (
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
