"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/lang-context";
import { whatsappLink, telLink, phones } from "@/lib/contact";
import { Category, categories } from "@/lib/categories";
import type { CategoryDetail as Detail } from "@/lib/category-details";
import WatermarkImage from "@/components/WatermarkImage";
import Reveal from "@/components/Reveal";
import { getStudioCaption } from "@/lib/studio-descriptions";
import { SITE } from "@/lib/site";

export default function CategoryDetail({
  category,
  photos = [],
  detail,
  h1Ar
}: {
  category: Category;
  photos?: string[];
  detail?: Detail;
  h1Ar?: string;
}) {
  const { t, lang } = useLang();
  const name = lang === "ar" ? category.ar : category.en;
  const heading = lang === "ar" ? h1Ar || category.ar : category.en;
  const desc = lang === "ar" ? category.descAr : category.descEn;

  return (
    <>
      {/* Banner */}
      <section className="relative py-14 sm:py-20 bg-ink fabric-texture overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full">
          <div className="glass-navy rounded-3xl p-6 sm:p-9 max-w-3xl fc-hero-enter">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-[11px] tracking-widest2 font-bold text-goldLight mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
              FIRST CLASS FOR UNIFORM
            </span>
            <h1 className="font-display font-bold text-white text-3xl sm:text-5xl leading-tight">
              {heading}
            </h1>
            <hr className="stitch-gold w-20 my-5" />
            <p className="text-mist max-w-lg leading-7">{desc}</p>
            <Link
              href={`/quote?model=${category.slug}`}
              className="fc-quote-btn inline-flex items-center gap-2 mt-6 rounded-full text-sm font-bold px-6 py-3"
            >
              <span>{lang === "ar" ? "احسب سعر " + name : "Get a quote for " + name}</span>
              <span aria-hidden className="fc-arrow">{lang === "ar" ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </section>

      {detail && (
        <section className="py-12 sm:py-16 fabric-paper border-b border-line">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-3 gap-8">
            <Reveal className="lg:col-span-2">
              <p className="text-ink leading-8 text-base sm:text-lg">{detail.about}</p>
              <h2 className="font-display font-bold text-ink text-lg mt-8 mb-4">
                {lang === "ar" ? `إيه اللي بيميّز ${name} عندنا؟` : `What makes our ${name} different?`}
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {detail.features.map((f) => (
                  <li key={f} className="glass-tile flex gap-3 rounded-xl p-4 text-sm text-ink">
                    <span className="text-gold shrink-0">✦</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delayMs={100} className="space-y-4">
              <div className="glass-navy rounded-2xl text-white p-5">
                <p className="text-goldLight text-xs font-bold mb-2">
                  {lang === "ar" ? "الخامة اللي بننصح بيها" : "Recommended fabric"}
                </p>
                <p className="text-sm text-mist leading-7">{detail.fabric}</p>
              </div>
              {detail.items.length > 0 && (
                <div className="glass-tile rounded-2xl p-5">
                  <p className="text-steel text-xs font-bold mb-3">
                    {lang === "ar" ? "أصناف مناسبة" : "Suitable products"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {detail.items.map((s) => {
                      const c = categories.find((x) => x.slug === s);
                      return c ? (
                        <Link
                          key={s}
                          href={`/sections/${s}`}
                          className="rounded-full border border-royal/40 bg-white text-royal text-xs font-semibold px-3 py-1.5 hover:bg-royal hover:text-white transition-colors"
                        >
                          {lang === "ar" ? c.ar : c.en}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
              <ShareLink slug={category.slug} name={name} ar={lang === "ar"} />
            </Reveal>
          </div>
        </section>
      )}

      {category.slug === "restaurant" && <RestaurantSeoContent />}

      {/* Gallery */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-dashed border-gold/45">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">{t.categoryPage.gallery}</h2>
            {photos.length > 0 && (
              <span className="text-xs font-bold text-steel">
                {lang === "ar" ? `${photos.length} موديل` : `${photos.length} items`}
              </span>
            )}
          </div>
          {photos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {photos.map((src, i) => (
                <WatermarkImage
                  key={src}
                  src={src}
                  alt={
                    lang === "ar"
                      ? `${heading} — تصنيع فرست كلاس لليونيفورم - موديل ${i + 1}`
                      : `${category.en} manufactured by First Class For Uniform - Model ${i + 1}`
                  }
                  fallbackLabel={name}
                  categorySlug={category.slug}
                  caption={getStudioCaption(src, lang)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gold/45 bg-paper px-6 py-14 text-center flex flex-col items-center justify-center gap-4">
              <span className="w-16 h-16 rounded-full bg-white border border-line flex items-center justify-center shadow-sm">
                <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={40} height={40} />
              </span>
              <div className="max-w-md">
                <p className="font-display font-bold text-ink text-lg">{name}</p>
                <p className="text-steel text-sm mt-1.5 leading-7">
                  {lang === "ar"
                    ? "جاري تحديث صور المصنع لهذا القسم. تواصل معنا على واتساب لإرسال صور الموديلات المتوفرة أو طلب عينة."
                    : "Workshop photos for this section are being updated. Message us on WhatsApp for available model photos or a sample."}
                </p>
              </div>
              <a
                href={whatsappLink(
                  lang === "ar"
                    ? `مرحبًا، حابب أطلب عرض سعر وصور موديلات ${category.ar}`
                    : `Hi, I'd like a quote and model photos for ${category.en}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] text-white text-sm font-semibold px-6 py-2.5 hover:opacity-90 transition-opacity"
              >
                {lang === "ar" ? "اطلب عرض سعر على واتساب" : "Get a quote on WhatsApp"}
              </a>
            </div>
          )}
          {photos.length > 0 && (
            <p className="text-steel text-xs mt-6 max-w-lg">{t.categoryPage.placeholderNote}</p>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-12 fabric-paper border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-5">
          <p className="font-display font-bold text-ink text-lg">
            {lang === "ar" ? `مهتم بـ ${name}؟` : `Interested in ${name}?`}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                lang === "ar"
                  ? `مرحبًا، حابب أطلب عرض سعر لـ ${category.ar}`
                  : `Hi, I'd like a quote for ${category.en}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] text-white text-sm font-semibold px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {t.categoryPage.whatsapp}
            </a>
            <a
              href={telLink(phones[0])}
              className="rounded-full border border-ink text-ink text-sm font-semibold px-6 py-3 hover:bg-ink hover:text-white transition-colors"
            >
              {t.categoryPage.call}
            </a>
            <a
              href={whatsappLink(
                lang === "ar"
                  ? `طلب عرض سعر: ${category.ar}`
                  : `Quote request: ${category.en}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-royal text-white text-sm font-semibold px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {t.categoryPage.requestQuote}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function RestaurantSeoContent() {
  return (
    <section className="py-14 sm:py-20 fabric-paper border-b border-line" aria-labelledby="restaurant-uniform-guide">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-royal text-xs font-bold tracking-widest mb-3">حل كامل لفريق المطعم</p>
          <h2 id="restaurant-uniform-guide" className="font-display font-bold text-ink text-2xl sm:text-3xl">
            يونيفورم مطاعم وكافيهات يعكس هوية المكان
          </h2>
          <p className="text-steel leading-8 mt-4">
            الزي الموحد جزء من تجربة العميل. لذلك نجهز لكل وظيفة في المطعم قطعة عملية ومريحة، من قميص الويتر والأيبرون إلى تيشيرت الكاشير وملابس الدليفري وجاكت الشيف. نطابق الألوان مع ديكور المكان ونطرّز اللوجو بطريقة واضحة وثابتة مع الغسيل.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-9">
          {[
            ["الصالة والكاشير", "قمصان أو بولو وأيبرون مريح للحركة، مع مكان واضح للوجو واسم الموظف."],
            ["الدليفري", "تيشيرتات بولو عملية بألوان ظاهرة ومقاسات مناسبة للشغل خارج المطعم."],
            ["المطبخ والشيف", "جاكت شيف ومرايل بخامات تتحمل الحرارة والبقع والغسيل المتكرر."]
          ].map(([title, text]) => (
            <article key={title} className="glass-tile rounded-2xl p-5">
              <h3 className="font-display font-bold text-ink text-lg">{title}</h3>
              <p className="text-steel text-sm leading-7 mt-2">{text}</p>
            </article>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          <div>
            <h2 className="font-display font-bold text-ink text-xl">كيف نجهز طلب يونيفورم المطعم؟</h2>
            <ol className="mt-5 space-y-3 text-steel text-sm leading-7 list-decimal list-inside">
              <li>ابعت اسم المطعم أو الكافيه واللوجو وعدد أفراد الفريق.</li>
              <li>نقترح الخامة واللون والقطع المناسبة لكل وظيفة.</li>
              <li>نراجع المقاسات والتفاصيل ونجهز عينة أو تصور مبدئي.</li>
              <li>نبدأ الإنتاج بعد اعتماد التصميم وننسق التسليم.</li>
            </ol>
          </div>
          <div>
            <h2 className="font-display font-bold text-ink text-xl">أسئلة شائعة عن يونيفورم المطاعم</h2>
            <div className="mt-5 space-y-4">
              {[
                ["هل يمكن تطريز لوجو المطعم؟", "نعم، نضيف تطريز اللوجو على القميص أو البولو أو الأيبرون حسب التصميم."],
                ["ما الخامة المناسبة للويتر؟", "البيكيه أو القطن المخلوط مناسب للقميص، مع كانفاس أو تويل للأيبرون حسب الاستخدام."],
                ["هل تنفذون كميات صغيرة أو كبيرة؟", "نراجع الكمية والمقاسات أولًا ونرسل لك عرض سعر مناسب قبل التنفيذ."]
              ].map(([question, answer]) => (
                <div key={question} className="glass-tile rounded-xl p-4">
                  <h3 className="font-bold text-ink text-sm">{question}</h3>
                  <p className="text-steel text-sm leading-7 mt-1">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShareLink({ slug, name, ar }: { slug: string; name: string; ar: boolean }) {
  const url = `${SITE}/sections/${slug}`;
  const copy = () => {
    try {
      navigator.clipboard.writeText(url);
      alert(ar ? "اتنسخ اللينك ✓" : "Link copied ✓");
    } catch {}
  };
  return (
    <div className="glass-tile rounded-2xl p-5">
      <p className="text-steel text-xs font-bold mb-3">{ar ? "لينك الصفحة دي" : "Link to this page"}</p>
      <div className="flex gap-2">
        <button onClick={copy} className="flex-1 rounded-full border border-ink text-ink text-xs font-bold py-2.5 hover:bg-ink hover:text-white transition-colors">
          {ar ? "انسخ اللينك" : "Copy link"}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(name + " — " + url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center rounded-full bg-[#25D366] text-white text-xs font-bold py-2.5 hover:opacity-90 transition-opacity"
        >
          {ar ? "ابعته واتساب" : "Share"}
        </a>
      </div>
    </div>
  );
}
