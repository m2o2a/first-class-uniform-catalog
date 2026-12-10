"use client";

import { useEffect, useState } from "react";

// =====================================================================
//  عرض سعر رسمي — the official quote document.
//  Prices and item wording come from Mohamed (Dec 10 2026). Do not edit
//  the numbers here without his say-so; this list is the only place the
//  printed quote reads prices from.
// =====================================================================

type QuoteItem = {
  title: string;
  spec?: string;
  sub?: string;
  price: number;
  highlight?: boolean;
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
    sub: "قيمة المصنعية للقطعة",
    price: 175,
    highlight: true
  }
];

const NOTE = "في حالة التطريز الخلفي، يضاف التطريز على العميل.";
const FOOTNOTE = "الأسعار للقطعة الواحدة بالجنيه المصري.";

function todayCairo() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
  return parts; // yyyy-mm-dd
}

function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${y} / ${m} / ${d}`;
}

export default function OfficialQuotePage() {
  const [quoteNo, setQuoteNo] = useState("");
  const [date, setDate] = useState("");
  const [customer, setCustomer] = useState({ name: "", company: "", phone: "", address: "" });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const iso = todayCairo();
    setDate(iso);
    const year = iso.slice(0, 4);
    const key = `fc-quote-seq-${year}`;
    const next = Number(window.localStorage.getItem(key) || 0) + 1;
    setQuoteNo(`FC-${year}-${String(next).padStart(3, "0")}`);
    setReady(true);
  }, []);

  const print = () => {
    // remember the number so the next quote in this browser continues the series
    const year = (date || todayCairo()).slice(0, 4);
    const seq = Number((quoteNo.split("-")[2] || "").replace(/\D/g, ""));
    if (seq) window.localStorage.setItem(`fc-quote-seq-${year}`, String(seq));
    window.print();
  };

  const field = (key: keyof typeof customer, label: string) => (
    <div className="flex items-baseline gap-2">
      <span className="shrink-0 text-[9.5pt] font-semibold text-[#0F2A44]">{label}</span>
      <input
        value={customer[key]}
        onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })}
        className="w-full min-w-0 flex-1 border-b border-dotted border-[#9AA6B2] bg-transparent px-1 pb-[1px] text-[10pt] text-[#16202B] outline-none focus:border-solid focus:border-[#0F2A44]"
        aria-label={label}
      />
    </div>
  );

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
            اكتب بيانات العميل ورقم العرض، وبعدين اطبع أو احفظ PDF. الأرقام والبنود ثابتة من قائمة أسعار فرست كلاس.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-steel">
              رقم العرض
              <input
                value={quoteNo}
                onChange={(e) => setQuoteNo(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
                dir="ltr"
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
            <label className="block text-xs font-semibold text-steel">
              السيد / السادة
              <input
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              الشركة
              <input
                value={customer.company}
                onChange={(e) => setCustomer({ ...customer, company: e.target.value })}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              التليفون
              <input
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
                dir="ltr"
              />
            </label>
            <label className="block text-xs font-semibold text-steel">
              العنوان
              <input
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={print}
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
          className="quote-sheet mx-auto flex min-h-[297mm] w-[210mm] flex-col bg-white px-[15mm] py-[13mm] text-[#16202B] shadow-xl print:shadow-none"
          dir="rtl"
          style={{ fontFamily: "Cairo, sans-serif" }}
        >
          {/* header */}
          <div className="flex items-start justify-between gap-5">
            <div className="flex h-[29mm] w-[26mm] shrink-0 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo/logo-mark.png" alt="شعار فرست كلاس" className="h-[18mm] w-[18mm] object-contain" />
            </div>

            <div className="flex-1 text-right">
              <div className="text-[24pt] font-black leading-none text-[#0F2A44]">فرست كلاس</div>
              <div className="mt-2 text-[9.5pt] tracking-[0.16em] text-[#5B6472]">FIRST CLASS FOR UNIFORM</div>
              <div className="mt-4 w-[62mm] space-y-2">
                {["العنوان", "تليفون", "السجل الضريبي"].map((label) => (
                  <div key={label} className="flex items-baseline gap-2">
                    <span className="shrink-0 text-[9pt] text-[#5B6472]">{label}</span>
                    <span className="h-[1px] w-full border-b border-dotted border-[#9AA6B2]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="w-[46mm] shrink-0 space-y-2 pt-1">
              <div className="flex items-baseline gap-2">
                <span className="shrink-0 text-[9.5pt] text-[#5B6472]">رقم العرض</span>
                <span className="flex-1 text-left text-[10.5pt] font-bold text-[#0F2A44]" dir="ltr">
                  {quoteNo}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="shrink-0 text-[9.5pt] text-[#5B6472]">التاريخ</span>
                <span className="flex-1 text-left text-[10.5pt] font-bold text-[#0F2A44]" dir="ltr">
                  {date ? prettyDate(date) : ""}
                </span>
              </div>
            </div>
          </div>

          {/* rule */}
          <div className="mt-5 border-t-[5px] border-[#0F2A44]" />
          <div className="mt-[3px] border-t-[1.5px] border-[#0F2A44]" />

          {/* title */}
          <div className="mt-8 text-center">
            <div className="text-[21pt] font-bold leading-none text-[#0F2A44]">عرض سعر</div>
            <div className="mx-auto mt-2 h-[3px] w-[48mm] bg-[#C9A227]" />
          </div>

          {/* customer */}
          <div className="mt-7 rounded-xl border border-[#E1E6EC] bg-[#F8F9FB] px-5 pb-5 pt-3">
            <div className="mb-2 text-[10pt] font-bold text-[#0F2A44]">بيانات العميل</div>
            <div className="grid grid-cols-2 gap-x-10 gap-y-4">
              {field("name", "السيد / السادة")}
              {field("company", "الشركة")}
              {field("phone", "التليفون")}
              {field("address", "العنوان")}
            </div>
          </div>

          {/* items */}
          <table className="mt-7 w-full border-collapse text-right">
            <thead>
              <tr className="bg-[#0F2A44] text-white">
                <th className="w-[12mm] border border-[#0F2A44] py-2 text-center text-[10pt] font-bold">م</th>
                <th className="border border-[#0F2A44] px-3 py-2 text-[10.5pt] font-bold">البند</th>
                <th className="w-[34mm] border border-[#0F2A44] px-2 py-2 text-center text-[10pt] font-bold leading-tight">
                  سعر القطعة
                  <br />
                  (جنيه)
                </th>
              </tr>
            </thead>
            <tbody>
              {ITEMS.map((item, i) => (
                <tr key={item.title} className={item.highlight ? "bg-[#FDF8E8]" : i % 2 === 1 ? "bg-[#F6F8FA]" : "bg-white"}>
                  <td className="border border-[#CFD6DE] py-3 text-center text-[10pt] text-[#5B6472]">{i + 1}</td>
                  <td className="border border-[#CFD6DE] px-3 py-3">
                    <div className="text-[11pt] font-bold text-[#16202B]">{item.title}</div>
                    {item.spec && <div className="mt-1 text-[9.5pt] text-[#5B6472]">{item.spec}</div>}
                    {item.sub && <div className="mt-1 text-[9.5pt] text-[#5B6472]">{item.sub}</div>}
                  </td>
                  <td className="border border-[#CFD6DE] px-2 py-3 text-center">
                    <span className="text-[13pt] font-extrabold text-[#16202B]">{item.price}</span>{" "}
                    <span className="text-[9pt] text-[#5B6472]">جنيه</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-2 text-left text-[8.5pt] text-[#5B6472]">{FOOTNOTE}</div>

          {/* note */}
          <div className="mt-6 border-r-[5px] border-[#C9A227] bg-[#FDF8E8] px-4 py-3 text-[10.5pt] text-[#16202B]">
            <span className="font-bold">ملاحظة:</span> {NOTE}
          </div>

          {/* signatures */}
          <div className="mt-16 flex items-start justify-between gap-10">
            <div className="w-[80mm]">
              <div className="text-center text-[11pt] font-bold text-[#0F2A44]">توقيع وختم البائع</div>
              <div className="mt-10 border-t border-[#9AA6B2]" />
              <div className="mt-1 text-[8.5pt] text-[#5B6472]">التاريخ:</div>
            </div>
            <div className="w-[80mm]">
              <div className="text-center text-[11pt] font-bold text-[#0F2A44]">موافقة العميل</div>
              <div className="mt-10 border-t border-[#9AA6B2]" />
              <div className="mt-1 text-[8.5pt] text-[#5B6472]">الاسم والتوقيع</div>
            </div>
          </div>

          {/* footer */}
          <div className="mt-auto flex items-end justify-between border-t border-[#E1E6EC] pt-2 text-[8.5pt] text-[#5B6472]">
            <span>
              فرست كلاس — First Class For Uniform
            </span>
            <span>{quoteNo ? `عرض سعر ${quoteNo}` : "عرض سعر"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
