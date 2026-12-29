"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/lang-context";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const }
  })
};

const stack = [
  {
    src: "/studio-enhanced/chef-2.jpg",
    altAr: "جاكت شيف أبيض بتطريز وتفصيل فرست كلاس لليونيفورم في مصر",
    altEn: "White chef jacket manufactured by First Class For Uniform in Egypt",
    cls: "top-0 end-[8%] w-[46%] rotate-[4deg] z-20",
    speed: -60
  },
  {
    src: "/studio-enhanced/hi-vis-1.jpg",
    altAr: "جاكت سلامة عالي الوضوح بشرائط عاكسة من تصنيع فرست كلاس لليونيفورم",
    altEn: "High-visibility safety jacket with reflective strips by First Class For Uniform",
    cls: "top-[18%] start-0 w-[42%] -rotate-[6deg] z-10",
    speed: -120
  },
  {
    src: "/studio-enhanced/jackets-1.jpg",
    altAr: "جاكت عمل ميداني يونيفورم من تصنيع فرست كلاس لليونيفورم",
    altEn: "Field workwear uniform jacket manufactured by First Class For Uniform",
    cls: "bottom-0 end-[22%] w-[44%] rotate-[-2deg] z-30",
    speed: -30
  }
];

function LayeredPhotos({ lang }: { lang: "ar" | "en" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y0 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : stack[0].speed]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : stack[1].speed]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : stack[2].speed]);
  const ys = [y0, y1, y2];

  return (
    <div ref={ref} className="relative w-full aspect-[5/4] max-w-[560px] mx-auto">
      {stack.map((p, i) => (
        <motion.div key={p.src} style={{ y: ys[i] }} className={`absolute ${p.cls}`}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04, rotate: 0, zIndex: 40 }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
              className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/90 shadow-2xl shadow-black/45 bg-[#F6F6F4]"
            >
              <Image src={p.src} alt={lang === "ar" ? p.altAr : p.altEn} fill sizes="(max-width: 768px) 45vw, 260px" className="object-contain p-2" priority={i === 0} />
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: "spring" }}
        className="absolute -bottom-2 start-[6%] z-40 rounded-full bg-gold text-ink text-xs font-bold px-4 py-2 shadow-lg"
      >
        ✦ SINCE 2009
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section className="relative min-h-[78svh] flex items-center overflow-hidden bg-ink fabric-texture py-14 lg:py-20">
      {/* subtle brand ambient glow */}
      <div className="pointer-events-none absolute -top-40 start-1/2 -translate-x-1/2 w-[70vw] h-[70vw] rounded-full bg-royal/20 blur-[140px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
      <div className="text-center lg:text-start">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="text-gold text-xs sm:text-sm tracking-widest2 font-bold mb-6"
        >
          {t.hero.eyebrow.toUpperCase()}
        </motion.p>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1}>
          <span className="inline-flex mx-auto lg:mx-0 mb-6 rounded-2xl bg-white p-2.5 shadow-xl shadow-black/30">
            <Image
              src="/logo/logo.png"
              alt={lang === "ar" ? "شعار فرست كلاس لتصنيع اليونيفورم في مصر" : "First Class For Uniform Egypt logo"}
              width={88}
              height={97}
              priority
            />
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className={`font-display font-bold text-white ${
            lang === "ar"
              ? "leading-[1.22] text-3xl sm:text-5xl md:text-[3.4rem]"
              : "leading-[1.02] text-4xl sm:text-6xl"
          }`}
        >
          {t.hero.title1}
          <span className="block text-mist text-lg sm:text-2xl mt-3 font-medium">
            {t.hero.title2}
          </span>
        </motion.h1>

        <motion.hr
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="stitch stitch-light w-20 mx-auto lg:mx-0 my-6"
        />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="text-mist text-sm sm:text-base leading-7 mb-8 max-w-xl mx-auto lg:mx-0"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
        >
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-gold text-ink font-bold text-sm sm:text-base px-8 py-3.5 shadow-lg shadow-black/30 hover:opacity-95 transition-all hover:scale-[1.02]"
          >
            <span>{lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}</span>
            <span aria-hidden>{lang === "ar" ? "←" : "→"}</span>
          </Link>
          <Link
            href="/sections"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors px-2 py-2"
          >
            {t.hero.browse}
          </Link>
        </motion.div>
      </div>
      <LayeredPhotos lang={lang} />
      </div>
    </section>
  );
}
