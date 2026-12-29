"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import SectorGrid from "@/components/SectorGrid";
import Reveal from "@/components/Reveal";
import { categories, productTypes } from "@/lib/categories";
import { sectors } from "@/lib/sectors";
import SayingsStrip from "@/components/SayingsStrip";
import { DEPOSIT_PERCENT } from "@/lib/pricing";

function ActionCards() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const cards = [
    { href: "/all-products", icon: "🛒", t: ar ? "اطلب دلوقتي" : "Order now", d: ar ? `جاهز: دفع كامل — بتطريز: عربون ${DEPOSIT_PERCENT}%` : `Ready: full pay — Embroidered: ${DEPOSIT_PERCENT}% deposit` },
    { href: "/all-products", icon: "📦", t: ar ? "اطلب عينة" : "Request a sample", d: ar ? "شوف الخامة بإيدك قبل الكمية" : "Feel the fabric before bulk" },
    { href: "/quote", icon: "🧮", t: ar ? "احسب السعر" : "Get a price", d: ar ? "سعر تقريبي فوري حسب الخامة والعدد" : "Instant estimate by fabric & qty" },
    { href: "/account", icon: "👤", t: ar ? "اعمل حساب" : "Create account", d: ar ? "تابع طلباتك وكررها بسهولة" : "Track and reorder easily" }
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((c, i) => (
        <Reveal key={c.t} delayMs={i * 65} className="h-full">
          <Link
            href={c.href}
            className="group glass-tile relative flex flex-col justify-between h-full rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-paper border border-gold/30 text-xl shadow-sm">
                  {c.icon}
                </span>
                <span aria-hidden className="fc-arrow text-gold text-sm font-bold">
                  {ar ? "←" : "→"}
                </span>
              </div>
              <p className="font-display font-bold text-ink mt-4 group-hover:text-royal transition-colors">
                {c.t}
              </p>
              <p className="text-steel text-xs sm:text-sm mt-1.5 leading-6">{c.d}</p>
            </div>
            <span aria-hidden className="mt-4 block border-t border-dashed border-gold/35" />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

function StatsStrip() {
  const { lang } = useLang();
  // Only figures backed by the site's own data. Client and production counts
  // stay off until the owner confirms them.
  const stats = [
    { n: "2009", ar: "بداية الرحلة", en: "Founded" },
    { n: String(categories.length), ar: "قسم متخصص", en: "Specialized sections" },
    { n: String(sectors.length), ar: "قطاعات في سابقة أعمالنا", en: "Sectors in our portfolio" }
  ];
  return (
    <Reveal>
      <div className="glass-navy grid grid-cols-3 rounded-2xl overflow-hidden divide-x rtl:divide-x-reverse divide-dashed divide-gold/30">
        {stats.map((s) => (
          <div key={s.n} className="py-7 sm:py-8 px-3 sm:px-5 text-center">
            <p className="font-display font-bold text-2xl sm:text-4xl text-goldLight tracking-tight">
              {s.n}
            </p>
            <p className="text-mist text-xs sm:text-sm mt-1.5 font-medium">
              {lang === "ar" ? s.ar : s.en}
            </p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default function HomePage({ previewPhotos }: { previewPhotos?: Record<string, string[]> }) {
  const { t, lang } = useLang();
  const featured = categories.slice(0, 9);

  return (
    <>
      <Hero />

      <section className="relative -mt-10 z-20 px-5 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <StatsStrip />
        </div>
      </section>

      <section className="pt-16 pb-6 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ActionCards />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.sectionsPage.eyebrow}
            title={t.sectionsPage.title}
            sub={t.sectionsPage.sub}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featured.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} photos={previewPhotos?.[c.slug]} />
            ))}
          </div>
          <Reveal className="text-center mt-11">
            <Link
              href="/sections"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/85 bg-white text-ink text-sm font-bold px-7 py-3.5 hover:bg-ink hover:text-goldLight hover:border-ink transition-colors shadow-sm"
            >
              <span>
                {lang === "ar" ? `شوف كل الأقسام (${categories.length})` : `See all ${categories.length} sections`}
              </span>
              <span aria-hidden className="fc-arrow">{lang === "ar" ? "←" : "→"}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 fabric-paper border-y border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow={lang === "ar" ? "تسوّق حسب الصنف" : "Shop by product"}
            title={lang === "ar" ? "الأصناف" : "Products"}
            sub={lang === "ar" ? "بنطلون، تيشيرت، قميص، جاكت، مريلة وايبرون — كله بتطريز لوجو شركتك" : "Trousers, tees, shirts, jackets and aprons — all with your logo"}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {productTypes.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} photos={previewPhotos?.[c.slug]} />
            ))}
          </div>
        </div>
      </section>

      <SayingsStrip />

      {/* Customizer teaser */}
      <section className="py-16 sm:py-20 fabric-paper border-y border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white px-3.5 py-1 text-[11px] tracking-widest2 font-bold text-royal mb-4 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
              {lang === "ar" ? "جديد" : "NEW"}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">
              {lang === "ar" ? "خصّص لونك ولوجوك قبل ما تطلب" : "Preview your color and logo before you order"}
            </h2>
            <p className="text-steel text-sm sm:text-base leading-7 mb-6 max-w-md">
              {lang === "ar"
                ? "على أي صورة منتج في الموقع، اضغط \"خصّص\" واختار اللون، وارفع لوجو شركتك، وشوف شكل تقريبي للمنتج قبل ما تطلب عرض السعر."
                : "On any product photo, tap \"Customize\" to pick a color and upload your logo — see an approximate preview before requesting a quote."}
            </p>
            <Link
              href="/all-products"
              className="group inline-flex items-center gap-2 rounded-full bg-ink text-white text-sm font-bold px-6 py-3.5 hover:bg-royal transition-colors shadow-md"
            >
              <span>{lang === "ar" ? "جرّب دلوقتي" : "Try it now"}</span>
              <span aria-hidden className="fc-arrow text-goldLight">{lang === "ar" ? "←" : "→"}</span>
            </Link>
          </Reveal>

          <Reveal delayMs={110} className="relative">
            <div className="glass-card-surface rounded-2xl border border-line p-6 shadow-xl">
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-dashed border-gold/40">
                <div className="flex gap-2">
                  {["#16308C", "#D62828", "#0B1224", "#C9A24B", "#1F6F43"].map((c) => (
                    <span key={c} className="w-7 h-7 rounded-full border-2 border-white shadow ring-1 ring-ink/10" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-steel">
                  {lang === "ar" ? "ألوان الخامات" : "Fabric Swatches"}
                </span>
              </div>
              <div className="aspect-square rounded-xl bg-paper border border-dashed border-gold/45 flex flex-col items-center justify-center gap-2 overflow-hidden">
                <span className="text-gold text-2xl" aria-hidden>✦</span>
                <span className="text-steel text-xs font-semibold">
                  {lang === "ar" ? "معاينة اللون وتطريز اللوجو" : "Color & logo embroidery preview"}
                </span>
              </div>
            </div>
            <div className="fc-float-slow absolute -top-3.5 -end-3 rounded-full border border-gold/50 bg-ink text-goldLight text-xs font-bold px-4 py-2 shadow-lg">
              {lang === "ar" ? "لون + لوجو" : "Color + Logo"}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-ink fabric-texture">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} sub={t.projects.sub} dark />
          <SectorGrid compact dark />
          <Reveal className="text-center mt-11">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 text-white text-sm font-bold px-7 py-3.5 hover:bg-gold hover:text-ink hover:border-gold transition-colors"
            >
              <span>{lang === "ar" ? "شوف سابقة الأعمال" : "See previous projects"}</span>
              <span aria-hidden className="fc-arrow">{lang === "ar" ? "←" : "→"}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 fabric-paper overflow-hidden">
        <Reveal className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <div className="glass-card-surface rounded-3xl border border-gold/35 p-8 sm:p-12 shadow-lg">
            <hr className="stitch-gold w-20 mx-auto mb-6" />
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">
              {lang === "ar"
                ? "ابعت الكتالوج، خلي عميلك يشوف شغلك من موبايله"
                : "Send the catalog, let your client see the work from their phone"}
            </h2>
            <p className="text-steel text-sm sm:text-base mb-8">
              {lang === "ar"
                ? "رابط واحد، يفتح على أي جهاز، ويقود مباشرة للتواصل."
                : "One link, opens on any device, leads straight to a conversation."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/quote"
                className="fc-quote-btn inline-flex items-center gap-2 rounded-full font-bold text-sm px-7 py-3.5"
              >
                <span>{lang === "ar" ? "اطلب عرض سعر" : "Request a Quote"}</span>
                <span aria-hidden className="fc-arrow">{lang === "ar" ? "←" : "→"}</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink text-ink text-sm font-bold px-7 py-3.5 hover:bg-ink hover:text-white transition-colors"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
