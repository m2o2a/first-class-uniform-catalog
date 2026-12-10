"use client";

import { useEffect, useState } from "react";

// =====================================================================
//  عرض سعر رسمي — the official quote document, laid out on Mohamed's own
//  letterhead (his paper, Dec 10 2026).
//  Prices and item wording come from him. Do not edit the numbers or the
//  trade terms here without his say-so; this list is the only place the
//  printed quote reads prices from.
// =====================================================================

type QuoteItem = {
  title: string;
  spec?: string;
  price: number;
};

const ITEMS: QuoteItem[] = [
  {
    title: "اوفرول جبردين 50/50",
    spec: "شامل: سوستة، عضم، عاكس مستورد عادي، تطريز أمامي",
    price: 775
  },
  {
    title: "اوفرول جبردين 30/30",
    spec: "شامل: سوستة، عضم، عاكس مستورد عادي، تطريز أمامي",
    price: 650
  },
  {
    title: "في حالة إن العميل يجيب القماش والاكسسوارات المصنعية",
    price: 175
  }
];

const PHONES = ["0242209841", "01149631070", "01009393147", "01141170834"];

function todayCairo() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date()); // yyyy-mm-dd
}

function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export default function OfficialQuotePage() {
  const [date, setDate] = useState("");
  const [company, setCompany] = useState("");
  const [attention, setAttention] = useState("");
  const [subject, setSubject] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDate(todayCairo());
    setReady(true);
  }, []);

  const shownDate = date ? prettyDate(date) : "__/__/____";

  return (
    <div className="bg-[#EEF0F3] py-6 print:bg-white print:py-0">
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body > header,
          body > footer,
          body > a,
          .no-print {
            display: none !important;
          }
          html,
          body {
            background: #fff !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
        @media screen and (max-width: 860px) {
          .quote-sheet {
            zoom: 0.46;
          }
        }
      `}</style>

      {/* ---------- screen toolbar ---------- */}
      <div className="no-print mx-auto mb-5 w-full max-w-[210mm] px-4">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
          <p className="text-signal text-[11px] font-bold tracking-widest2">FIRST CLASS FOR UNIFORM</p>
          <h1 className="font-display mt-1 text-xl font-bold text-ink">عرض سعر رسمي</h1>
          <p className="mt-1 text-sm text-steel">
            املا بيانات العميل والموضوع، وبعدين اطبع أو احفظ PDF. البنود والأسعار والشروط ثابتة من ورقه فرست كلاس.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-steel">
              السادة شركة
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="اسم الشركة"
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              عناية السيد
              <input
                value={attention}
                onChange={(e) => setAttention(e.target.value)}
                placeholder="مدير المشتريات"
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              الخاص بـ
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="مثال: يونيفورم الأمن"
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              التاريخ
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
                dir="ltr"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            disabled={!ready}
            className="mt-4 w-full rounded-full bg-royal px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
          >
            اطبع / احفظ PDF
          </button>
        </div>
      </div>

      {/* ---------- the document ---------- */}
      <div className="w-full overflow-x-auto print:overflow-visible">
        <div
          className="quote-sheet relative mx-auto flex min-h-[295mm] w-[210mm] flex-col overflow-hidden bg-white px-[26mm] pb-[9mm] pt-[11mm] text-black shadow-xl print:shadow-none"
          dir="rtl"
          style={{ fontFamily: "Cairo, sans-serif" }}
        >
          {/* watermark */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/4-first-class-logo-faint.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[185mm] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.10]"
            style={{ mixBlendMode: "multiply" }}
          />

          <div className="relative z-10 flex flex-1 flex-col">
            {/* header */}
            <div className="flex items-start justify-between gap-6">
              <div className="text-right">
                <div className="text-[29pt] font-black leading-[1.05]">فرست كلاس</div>
                <div className="mt-2 text-[14pt] font-bold">للتوريدات العمومية وصناعة الملابس</div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo/3-first-class-logo.png" alt="شعار فرست كلاس" className="mt-1 w-[36mm] shrink-0" />
            </div>

            <div className="mt-4 text-center text-[16pt] font-bold">عرض السعر</div>

            {/* addressee */}
            <div className="mt-8 text-[13pt] font-bold leading-[1.9]">
              <div>السادة شركة / {company.trim() || "......"}</div>
              <div>عناية السيد / {attention.trim() || "مدير المشتريات"}</div>
              <div>
                <span className="underline decoration-1 underline-offset-4">تحية طيبه وبعد.....</span>
              </div>
            </div>

            {/* intro */}
            <p className="mt-6 text-justify text-[13pt] font-bold leading-[1.95]">
              تتشرف شركة فرست كلاس للتوريدات العمومية وصناعة الملابس بتقديم عرض السعر لسيادتكم الخاص بـ{" "}
              {subject.trim() || "......"} لشركتكم الموقرة آملين أن ينال رضاك.
            </p>

            {/* items */}
            <table className="mx-auto mt-5 w-full border-collapse text-center">
              <thead>
                <tr className="bg-[#C6D9F1]">
                  <th className="w-[14mm] border-[1.5px] border-black py-1.5 text-[11.5pt] font-bold">م</th>
                  <th className="border-[1.5px] border-black py-1.5 text-[12.5pt] font-bold">بيان</th>
                  <th className="w-[26mm] border-[1.5px] border-black py-1.5 text-[11.5pt] font-bold">السعر</th>
                </tr>
              </thead>
              <tbody>
                {ITEMS.map((item, i) => (
                  <tr key={item.title}>
                    <td className="border-[1.5px] border-black py-2 text-[11.5pt] font-bold">{i + 1}</td>
                    <td className="border-[1.5px] border-black px-3 py-2">
                      <div className="text-[12pt] font-bold leading-snug">{item.title}</div>
                      {item.spec && <div className="mt-1 text-[10.5pt] font-bold leading-snug">{item.spec}</div>}
                    </td>
                    <td className="border-[1.5px] border-black py-2 text-[12.5pt] font-bold">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 text-right text-[13pt] font-bold">التطريز الخلفي يضاف على العميل.</div>

            {/* terms */}
            <div className="mt-5 text-[12pt] font-bold leading-[1.85]">
              <div>شروط الدفع :- مقدم 50 % والباقي عند التسليم</div>
              <div>شروط التسليم :- مخازنكم طبقا للمقاسات المتفق عليها</div>
              <div>السعر :- غير شامل ضريبة القيمة المضافة</div>
              <div>السعر :- ساري لمدة اسبوع من {shownDate}</div>
              <div>عند قبول عرض السعر برجاء الامضاء والارسال</div>
              <div className="mt-2 border-t border-black" />
            </div>

            <div className="mt-4 text-[13pt] font-bold">وتفضلوا بقبول فائق الاحترام .....</div>

            {/* customer signature */}
            <div className="mt-14 w-[70mm] text-[13pt] font-bold leading-[2]">
              <div>مدير المشتريات</div>
              <div className="mt-1">( .............................. )</div>
            </div>

            {/* footer */}
            <div className="mt-auto pt-4 text-center text-[12pt] font-bold" dir="ltr">
              {PHONES.join(" - ")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
