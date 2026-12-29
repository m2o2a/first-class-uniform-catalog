"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import { Category } from "@/lib/categories";

const gradients = [
  "from-royal to-ink",
  "from-signal to-ink",
  "from-ink to-royal",
  "from-steel to-ink"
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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });

  useEffect(() => {
    if (photos.length < 2 || !inView) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      iv = setInterval(() => setCur((c) => (c + 1) % photos.length), 3200);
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
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 8) * 0.05, ease: "easeOut" }}
    >
    <Link
      href={`/sections/${category.slug}`}
      className="group relative block overflow-hidden rounded-2xl aspect-square border border-line bg-[#F6F6F4] shadow-sm hover:shadow-md hover:border-royal/40 transition-all"
    >
      {!shown && (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} fabric-texture opacity-95 group-hover:scale-105 transition-transform duration-700 ease-out`}
        />
      )}
      {!shown && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-16 px-4 pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center shadow-lg">
            <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
              <Image src="/logo/logo-mark.png" alt="" width={30} height={30} />
            </span>
          </div>
          <span className="mt-3 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[10px] font-semibold text-white/90">
            {lang === "ar" ? "صور المصنع قريبًا" : "Photos coming soon"}
          </span>
        </div>
      )}
      <AnimatePresence initial={false}>
        {shown && (
          <motion.div
            key={shown}
            className="absolute inset-x-0 top-0 bottom-14 bg-[#F6F6F4]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src={shown}
              alt={
                lang === "ar"
                  ? `${category.ar} — ${category.descAr} | فرست كلاس لليونيفورم`
                  : `${category.en} — ${category.descEn} | First Class For Uniform`
              }
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-contain p-3 group-hover:scale-[1.03] transition-transform duration-500"
              onError={() => drop(shown)}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {shown ? (
        <div className="absolute inset-x-0 bottom-0 bg-white/95 border-t border-line/80 px-3.5 py-2.5 flex flex-col justify-center">
          <h3 className="text-ink font-display font-bold text-sm sm:text-base leading-snug truncate">
            {lang === "ar" ? category.ar : category.en}
          </h3>
          <p className="text-steel text-[11px] sm:text-xs mt-0.5 truncate">
            {lang === "ar" ? category.descAr : category.descEn}
          </p>
        </div>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-4">
            <h3 className="text-white font-display font-bold text-base leading-tight">
              {lang === "ar" ? category.ar : category.en}
            </h3>
            <p className="text-white/75 text-xs mt-1">
              {lang === "ar" ? category.descAr : category.descEn}
            </p>
          </div>
        </>
      )}
      {shown && shown.startsWith("/ai/") && (
        <span className="absolute top-2.5 start-2.5 z-10 rounded-full bg-ink/80 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm">
          {lang === "ar" ? "صورة توضيحية" : "Illustrative image"}
        </span>
      )}
    </Link>
    </motion.div>
  );
}
