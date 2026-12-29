"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { clientLogos, type ClientLogo } from "@/lib/client-logos";
import { sectors, type Sector } from "@/lib/sectors";
import { whatsappLink } from "@/lib/contact";
import Reveal from "@/components/Reveal";

const sectorLinks: Record<Sector["key"], string> = {
  security: "/sections/security",
  hospitals: "/sections/medical",
  restaurants: "/sections/restaurant",
  cleaning: "/sections/cleaning",
  petroleum: "/sections/petroleum",
  construction: "/sections/construction",
  factories: "/sections/factory"
};

// Company values documented in First Class's official profile sheet
const values = [
  { ar: "الأشخاص", en: "People", dAr: "نختار الكفاءات ونحافظ عليها ونمنحها بيئة عمل صحية.", dEn: "We hire, keep, and support skilled people." },
  { ar: "الموارد", en: "Resources", dAr: "توظيف الخامات بكفاءة وتجنب الهدر في التصنيع.", dEn: "Thoughtful use of fabric and production resources." },
  { ar: "التركيز على العميل", en: "Customer focus", dAr: "تفصيل يناسب طبيعة عمل كل فريق ومتطلباته.", dEn: "Uniforms tailored to each team's daily work." },
  { ar: "الاحترام والإنصاف", en: "Respect & fairness", dAr: "تعامل بنزاهة ووضوح مع العملاء والشركاء.", dEn: "Clear, fair dealings with clients and partners." },
  { ar: "الجودة", en: "Quality", dAr: "التزام بمستوى ثابت في القص والتقفيل والتطريز.", dEn: "Consistent standards in cutting, stitching, and embroidery." }
];

function LogoTile({ logo, index, lang }: { logo: ClientLogo; index: number; lang: "ar" | "en" }) {
  const [active, setActive] = useState(false);

  return (
    <Reveal delayMs={(index % 10) * 45}>
      <button
        type="button"
        onClick={() => setActive((v) => !v)}
        aria-pressed={active}
        data-active={active ? "true" : "false"}
        className="glass-logo-tile group relative w-full aspect-[5/3] rounded-2xl p-4 sm:p-5 flex items-center justify-center focus-visible:outline-none"
      >
        <div className="relative w-full h-full">
          <Image
            src={logo.src}
            alt={lang === "ar" ? logo.altAr : logo.altEn}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 200px"
            className="glass-logo-img object-contain"
          />
        </div>
      </button>
    </Reveal>
  );
}

export default function ClientsSheets({ showQuoteCta = true }: { showQuoteCta?: boolean }) {
  const { t, lang } = useLang();
  const ar = lang === "ar";

  const grouped = useMemo(() => {
    if (clientLogos.length === 0) return null;

    const bySector = new Map<Sector["key"], ClientLogo[]>();
    const ungrouped: ClientLogo[] = [];

    for (const logo of clientLogos) {
      if (logo.sector) {
        const list = bySector.get(logo.sector) ?? [];
        list.push(logo);
        bySector.set(logo.sector, list);
      } else {
        ungrouped.push(logo);
      }
    }

    return { bySector, ungrouped };
  }, []);

  return (
    <div className="space-y-14">
      {/* On-page Client Logo Wall */}
      <section aria-labelledby="clients-logo-wall-heading">
        <Reveal className="max-w-2xl mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-paper px-3.5 py-1 text-[11px] tracking-widest2 font-bold text-royal mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
            {ar ? "جدار الشعارات" : "CLIENT LOGO WALL"}
          </span>
          <h2 id="clients-logo-wall-heading" className="font-display font-bold text-2xl sm:text-3xl text-ink leading-snug">
            {ar
              ? "شركات ومؤسسات نعمل معها في مصر"
              : "Organizations we manufacture uniforms for in Egypt"}
          </h2>
          <p className="text-steel text-sm sm:text-base mt-2 leading-7">
            {clientLogos.length > 0
              ? ar
                ? "مرّر المؤشر أو اضغط على أي شعار لعرضه بألوانه الكاملة."
                : "Hover or tap any logo to view it in full color."
              : ar
                ? "نجهز حاليًا عرض شعارات العملاء المعتمدة من ملفات المصنع في هذه الصفحة."
                : "We are preparing our verified client logos from approved factory files for this wall."}
          </p>
          <hr className="stitch-gold w-20 mt-5" />
        </Reveal>

        {grouped ? (
          <div className="space-y-12">
            {sectors.map((s) => {
              const items = grouped.bySector.get(s.key);
              if (!items || items.length === 0) return null;
              return (
                <div key={s.key}>
                  <div className="flex items-center justify-between mb-5 pb-2.5 border-b border-dashed border-gold/45">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                      {t.sectorNames[s.key]}
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                    {items.map((logo, i) => (
                      <LogoTile key={logo.id} logo={logo} index={i} lang={lang} />
                    ))}
                  </div>
                </div>
              );
            })}

            {grouped.ungrouped.length > 0 && (
              <div>
                {grouped.bySector.size > 0 && (
                  <div className="flex items-center justify-between mb-5 pb-2.5 border-b border-dashed border-gold/45">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                      {ar ? "عملاء آخرون" : "Additional clients"}
                    </h3>
                  </div>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                  {grouped.ungrouped.map((logo, i) => (
                    <LogoTile key={logo.id} logo={logo} index={i} lang={lang} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="glass-tile rounded-3xl border border-dashed border-gold/45 p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <span className="w-14 h-14 shrink-0 rounded-2xl bg-paper border border-gold/35 flex items-center justify-center shadow-sm">
                  <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={36} height={36} />
                </span>
                <div className="space-y-1.5">
                  <p className="font-display font-bold text-ink text-lg">
                    {ar
                      ? "جاري تحديث شعارات العملاء المعتمدة"
                      : "Verified client logos coming soon"}
                  </p>
                  <p className="text-steel text-sm leading-7 max-w-2xl">
                    {ar
                      ? "نحرص على عرض الشعارات الحقيقية بوضوح ودقة فقط. تواصل معنا لطلب قائمة سابقة الأعمال أو عينات خامات وتطريز للقطاع الخاص بك."
                      : "We only publish clear, verified client logos. Contact us to request sector references or fabric and embroidery samples for your team."}
                  </p>
                </div>
              </div>

              {/* Verified sectors served — no invented counts */}
              <div className="mt-7 pt-6 border-t border-dashed border-gold/35">
                <p className="text-xs font-bold tracking-widest2 text-royal mb-3.5">
                  {ar ? "القطاعات التي نصنّع لها منذ 2009" : "SECTORS WE MANUFACTURE FOR SINCE 2009"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sectors.map((s) => (
                    <Link
                      key={s.key}
                      href={sectorLinks[s.key]}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-gold hover:bg-white transition-colors"
                    >
                      <span>{t.sectorNames[s.key]}</span>
                      <span aria-hidden className="fc-arrow text-gold text-xs">
                        {ar ? "←" : "→"}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* Factory Profile & Values */}
      <Reveal>
        <div className="glass-navy rounded-3xl text-white p-7 sm:p-10">
          <p className="text-goldLight text-xs font-bold tracking-widest2 mb-2">
            {ar ? "منذ 2009 — شبرا الخيمة، مصر" : "SINCE 2009 — SHUBRA EL-KHEIMA, EGYPT"}
          </p>
          <p className="leading-8 text-mist text-sm sm:text-base max-w-3xl">
            {ar
              ? "منذ عام 2009 تعمل مجموعة فرست كلاس في تصنيع اليونيفورم والتوريدات العمومية في السوق المصري، مع التركيز على جودة الخامات والتفصيل والتطريز لتلبية احتياجات الشركات والمؤسسات في مختلف القطاعات."
              : "Since 2009, First Class has manufactured uniforms and general supplies in Egypt, focusing on fabric quality, tailoring, and logo embroidery for companies across diverse sectors."}
          </p>
          <hr className="stitch-gold w-20 my-6" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {values.map((v) => (
              <div key={v.ar} className="glass-tile-dark rounded-2xl p-4">
                <p className="font-display font-bold text-white text-sm flex items-center gap-1.5">
                  <span className="text-gold" aria-hidden>✦</span>
                  <span>{ar ? v.ar : v.en}</span>
                </p>
                <p className="text-mist text-xs leading-6 mt-1.5">{ar ? v.dAr : v.dEn}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Quote CTA */}
      {showQuoteCta && (
        <Reveal>
          <div className="glass-card-surface rounded-3xl border border-gold/35 p-7 sm:p-10 text-center">
            <hr className="stitch-gold w-20 mx-auto mb-5" />
            <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
              {ar ? "جهّز يونيفورم فريقك مع فرست كلاس" : "Equip your team with First Class"}
            </h3>
            <p className="text-steel text-sm sm:text-base mt-2 mb-7 max-w-xl mx-auto leading-7">
              {ar
                ? "ابعتلنا القطاع والعدد المطلوب، ونجهز لك عرض سعر واضح أو عينة خامة قبل التنفيذ."
                : "Share your sector and estimated quantity, and we will prepare a clear quote or fabric sample before production."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/quote"
                className="fc-quote-btn inline-flex items-center gap-2 rounded-full font-bold text-sm sm:text-base px-8 py-3.5"
              >
                <span>{ar ? "اطلب عرض سعر" : "Request a Quote"}</span>
                <span aria-hidden className="fc-arrow">{ar ? "←" : "→"}</span>
              </Link>
              <a
                href={whatsappLink(
                  ar
                    ? "مرحبًا، حابب أطلب عرض سعر لليونيفورم وسابقة الأعمال لقطاع شركتنا"
                    : "Hi, I'd like to request a uniform quote and sector references"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/80 bg-white text-ink text-sm font-bold px-6 py-3.5 hover:bg-ink hover:text-white transition-colors"
              >
                {ar ? "تواصل واتساب" : "WhatsApp"}
              </a>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
