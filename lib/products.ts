// 🧵 منتجات المصنع — متزامنة من برنامج الـERP (الموديلات + الوصف + الألوان)
// الألوان الفاضية = «حسب الطلب». المقاسات: tops (صدر) · pants (وسط) · free (مقاس فري).

export type SizeType = "tops" | "pants" | "free";

export type Product = {
  slug: string;
  erpId: number;
  ar: string;
  en: string;
  section: string; // slug القسم في lib/categories.ts
  descAr: string;
  descEn: string;
  colorsAr: string[];
  colorsEn: string[];
  sizes: SizeType[];
};

export const products: Product[] = [
  { slug: "baggy-cargo-pants", erpId: 1, ar: "بنطلون باجي", en: "Cargo Work Trousers", section: "pants", sizes: ["pants"], colorsAr: [], colorsEn: [],
    descAr: "بنطلون باجي عملي بـ 6 جيوب: 2 منفاخ جانبي بغطاء و2 خلفي، بسوستة وزراير قوية، مناسب لأفراد الأمن والحراسات والشغل الميداني. تواصل معنا لطلب عرض سعر.",
    descEn: "Practical 6-pocket cargo trousers with two flapped side bellows pockets, two back pockets, zip and button closure, suited for security and field teams. Contact us for a quote." },
  { slug: "polo-tshirt", erpId: 2, ar: "تي شيرت بولو", en: "Polo T-Shirt", section: "polo", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "تي شيرت بولو بياقة وبندة بزرارين، مع إمكانية إضافة شريط عاكس وتطريز أو طباعة لوجو الشركة على الصدر. تواصل معنا لطلب عرض سعر.",
    descEn: "Collared polo shirt with a two-button placket, optional reflective stripe, and chest logo embroidery or printing. Contact us for a quote." },
  { slug: "classic-security-trousers", erpId: 3, ar: "بنطلون أمن كلاسيك", en: "Classic Security Trousers", section: "pants", sizes: ["pants"], colorsAr: [], colorsEn: [],
    descAr: "بنطلون أمن كلاسيك رسمي بجيب خلفي وسوستة وزرار، مناسب لأفراد الأمن والاستقبال والمكاتب. تواصل معنا لطلب عرض سعر.",
    descEn: "Formal classic security trousers with back pocket and zip-and-button closure, suited for security, reception, and office staff. Contact us for a quote." },
  { slug: "classic-shirt", erpId: 4, ar: "قميص كلاسيك", en: "Classic Shirt", section: "shirts", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "قميص كلاسيك رسمي بياقة وأساور متماسكة و10 أزرار أمامية، مناسب للأمن والاستقبال والشركات مع تطريز شعار الشركة على الصدر. تواصل معنا لطلب عرض سعر.",
    descEn: "Formal classic uniform shirt with structured collar and cuffs, 10 front buttons, and optional chest logo embroidery for security, reception, and corporate teams. Contact us for a quote." },
  { slug: "cap", erpId: 5, ar: "كاب", en: "Cap", section: "accessories", sizes: ["free"], colorsAr: [], colorsEn: [],
    descAr: "كاب يونيفورم بمقاس موحد مع إمكانية تطريز لوجو الشركة على الواجهة، مناسب للأمن والعمال والفعاليات. تواصل معنا لطلب عرض سعر.",
    descEn: "One-size uniform cap with front company logo embroidery, suited for security teams, workers, and events. Contact us for a quote." },
  { slug: "waist-apron", erpId: 6, ar: "إيبرون نص", en: "Waist Apron", section: "waist-apron", sizes: ["free"], colorsAr: [], colorsEn: [],
    descAr: "إيبرون نص من الوسط للأسفل برباط وسط طويل، عملي للجرسونات والكاشير والمطابخ مع إمكانية تطريز لوجو المطعم. تواصل معنا لطلب عرض سعر.",
    descEn: "Half-length waist apron with long waist ties for waiters, cashiers, and kitchens, with optional restaurant logo embroidery. Contact us for a quote." },
  { slug: "bib-apron", erpId: 7, ar: "مريلة صدر", en: "Bib Apron", section: "bib-apron", sizes: ["free"], colorsAr: [], colorsEn: [],
    descAr: "مريلة كاملة بصدر ورباط رقبة ووسط وجيب أمامي كبير للمطابخ والكافيهات مع تطريز أو طباعة لوجو المكان. تواصل معنا لطلب عرض سعر.",
    descEn: "Full bib apron with neck and waist ties and a large front pocket for kitchens and cafés, with embroidered or printed logo. Contact us for a quote." },
  { slug: "chef-jacket", erpId: 8, ar: "جاكت شيف", en: "Chef Jacket", section: "chef", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "جاكت شيف بياقة واقفة وأزرار أمامية وتحديد بلون مختلف على الياقة والجنب والأساور، مع تطريز لوجو المطعم أو اسم الشيف. تواصل معنا لطلب عرض سعر.",
    descEn: "Stand-collar chef jacket with front buttons and contrast piping on the collar, sides, and cuffs, with optional restaurant logo or chef name embroidery. Contact us for a quote." },
  { slug: "security-belt", erpId: 9, ar: "حزام أمن (إيش)", en: "Security Belt", section: "accessories", sizes: ["free"], colorsAr: [], colorsEn: [],
    descAr: "حزام أمن بتوكة معدنية قوية يكمل زي أفراد الأمن والحراسات. تواصل معنا لطلب عرض سعر.",
    descEn: "Security uniform belt with a sturdy metal buckle designed to complete guarding attire. Contact us for a quote." },
  { slug: "sweatpants", erpId: 10, ar: "شروال", en: "Sweatpants", section: "pants", sizes: ["pants"], colorsAr: [], colorsEn: [],
    descAr: "شروال رياضي بوسط أستك ورباط وأستك في نهاية الرجل وجيبين جانبيين، مناسب للعمل الحركي والمدارس. تواصل معنا لطلب عرض سعر.",
    descEn: "Elastic-waist drawstring sweatpants with elasticated ankle cuffs and two side pockets for active roles and school wear. Contact us for a quote." },
  { slug: "waistcoat", erpId: 11, ar: "صديري", en: "Waistcoat", section: "hotel", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "صديري رسمي مبطن بأزرار أمامية وجيوب، يرتدى فوق القميص لفرق الاستقبال والفنادق والمطاعم والأمن. تواصل معنا لطلب عرض سعر.",
    descEn: "Lined formal button-front waistcoat with pockets, worn over a shirt for hotel reception, hospitality, and security staff. Contact us for a quote." },
  { slug: "utility-vest", erpId: 12, ar: "فيست عملي", en: "Utility Vest", section: "construction", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "فيست عملي بدون أكمام بسوستة أمامية وجيوب متعددة بغطاء وسوست، مناسب للمشرفين والمهندسين والعمل الميداني مع خيار الشرائط العاكسة واللوجو. تواصل معنا لطلب عرض سعر.",
    descEn: "Sleeveless zip-front utility vest with multiple flapped and zipped pockets for supervisors, engineers, and field crews, with optional reflective strips and logo. Contact us for a quote." },
  { slug: "twill-bib-apron", erpId: 14, ar: "مريلة جبردين ترجال", en: "Twill Bib Apron", section: "bib-apron", sizes: ["free"], colorsAr: [], colorsEn: [],
    descAr: "مريلة بصدر وجيب أمامي للمطابخ والمصانع والورش مع إمكانية إضافة شعار الشركة. تواصل معنا لطلب عرض سعر.",
    descEn: "Full-front bib apron with front pocket for kitchens, factories, and workshops, with optional company branding. Contact us for a quote." },
  { slug: "work-suit", erpId: 15, ar: "بدلة عمال", en: "Work Suit", section: "factory", sizes: ["tops", "pants"], colorsAr: [], colorsEn: [],
    descAr: "بدلة عمال قطعتين (جاكت بجيبي صدر بغطاء وأساور أستك + بنطلون بجيوب جانبية بغطاء) مع خيار الشرائط العاكسة ولوجو الشركة للمصانع والمخازن والصيانة. تواصل معنا لطلب عرض سعر.",
    descEn: "Two-piece work suit (jacket with two flapped chest pockets and elastic cuffs + trousers with flapped side pockets) with optional reflective stripes and company logo. Contact us for a quote." },
  { slug: "waterproof-fur-collar-jacket", erpId: 16, ar: "جاكت أمن وتر بروف بياقة فرو", en: "Waterproof Security Jacket with Fur Collar", section: "jackets", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "جاكت أمن شتوي مبطن بياقة فرو مخصص لورديات الحراسة والعمل الخارجي في الطقس البارد. تواصل معنا لطلب عرض سعر.",
    descEn: "Lined winter security jacket with a fur-trimmed collar for outdoor guard shifts in cold weather. Contact us for a quote." },
  { slug: "gabardine-security-jacket", erpId: 17, ar: "جاكت أمن جبردين مبطن", en: "Lined Gabardine Security Jacket", section: "jackets", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "جاكت أمن شتوي مبطن بياقة وإغلاق أمامي وجيوب عملية مع إمكانية تطريز شعار الشركة. تواصل معنا لطلب عرض سعر.",
    descEn: "Quilted-lining winter security jacket with collar, front closure, practical pockets, and optional embroidered company logo. Contact us for a quote." },
  { slug: "waterproof-jacket", erpId: 18, ar: "جاكت وتر بروف", en: "Waterproof Jacket", section: "jackets", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "جاكت عمل شتوي مبطن بضبط عند الوسط وأكمام طويلة للعمل الخارجي والمواقع. تواصل معنا لطلب عرض سعر.",
    descEn: "Lined outdoor winter work jacket with adjustable waist and long sleeves for field and site duty. Contact us for a quote." },
  { slug: "fur-lined-waterproof-jacket", erpId: 19, ar: "جاكت وتر بروف ببطانة فرو", en: "Fur-Lined Waterproof Jacket", section: "jackets", sizes: ["tops"], colorsAr: [], colorsEn: [],
    descAr: "جاكت شتوي ببطانة فرو وياقة واقفة وسوستة وكبسون وجيبين بغطاء للحراسات الليلية والعمل في الطقس البارد. تواصل معنا لطلب عرض سعر.",
    descEn: "Winter jacket with fur lining, stand collar, zip-and-snap closure, and two flapped pockets for night shifts and cold sites. Contact us for a quote." }
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsInSection = (section: string) => products.filter((p) => p.section === section);

// 📏 دليل المقاسات (تقريبي — بيتأكد بعينة)
export const sizeTables: Record<"tops" | "pants", { titleAr: string; titleEn: string; colsAr: string[]; colsEn: string[]; rows: string[][] }> = {
  tops: { titleAr: "قمصان وتيشيرتات وجواكت", titleEn: "Shirts, tees & jackets",
    colsAr: ["المقاس", "محيط الصدر (سم)", "الوزن (كجم)"], colsEn: ["Size", "Chest (cm)", "Weight (kg)"],
    rows: [["S", "96–100", "55–65"], ["M", "100–106", "65–75"], ["L", "106–112", "75–85"], ["XL", "112–118", "85–95"], ["2XL", "118–124", "95–105"], ["3XL", "124–130", "105–115"], ["4XL", "130–138", "115–130"]] },
  pants: { titleAr: "بناطيل وشروال", titleEn: "Trousers",
    colsAr: ["المقاس", "محيط الوسط (سم)", "رقم", "الوزن (كجم)"], colsEn: ["Size", "Waist (cm)", "No.", "Weight (kg)"],
    rows: [["S", "76–80", "30", "55–65"], ["M", "81–86", "32", "65–75"], ["L", "87–92", "34", "75–85"], ["XL", "93–98", "36", "85–95"], ["2XL", "99–104", "38", "95–105"], ["3XL", "105–110", "40", "105–115"], ["4XL", "111–118", "42–44", "115–130"]] }
};

export const sizeTipsAr = [
  "هات قميص أو بنطلون بيظبط عليك، افرده وقيس من الباط للباط واضرب في 2 — ده محيط الصدر. وللبنطلون قيس عرض الوسط واضرب في 2.",
  "أو بشريط مقاس: الصدر عند أعرض حتة تحت الباط، والوسط عند خط السُرّة.",
  "لو بين مقاسين خد الأكبر — يونيفورم الشغل محتاج راحة في الحركة.",
  "للشركات: ابعتلنا كشف بالأطوال والأوزان، وإحنا نوزّع المقاسات ونبعت عينة مقاسات تتجرب الأول."
];
export const sizeTipsEn = [
  "Take a shirt or trousers that fit you well, lay flat and measure armpit to armpit × 2 — that's your chest. For trousers, measure the waist width × 2.",
  "Or with a tape: chest at the fullest part under the arms, waist at the navel line.",
  "Between two sizes? Choose the larger — workwear needs room to move.",
  "For companies: send us a list of heights and weights; we'll assign sizes and send a sizing sample set first."
];
