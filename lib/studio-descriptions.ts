import type { Lang } from "@/lib/dictionary";

export type StudioDescription = {
  ar: string;
  en: string;
};

// Short, unique Arabic & English descriptions for each First Class studio photo (public/studio/*).
// Describes ONLY visible garment features (type, color, collar, sleeves, pockets, stripes, closure)
// plus the contact-for-quote CTA. No unconfirmed fabric, weight, wash temp, certification, price, stock, or delivery claims.
export const studioDescriptions: Record<string, StudioDescription> = {
  "/studio/chef-1.jpg": {
    ar: "جاكت شيف أبيض بأكمام طويلة وياقة واقفة وأساور مطوية بكاروه أحمر وأبيض، إغلاق مزدوج بصفين أزرار داكنة وجيب صدر أيسر. تواصل معنا لطلب عرض سعر.",
    en: "White long-sleeve double-breasted chef jacket with red-and-white checkered stand collar and rolled cuffs, dark buttons, and left chest pocket. Contact us for a quote."
  },
  "/studio/chef-2.jpg": {
    ar: "جاكت شيف أبيض بأكمام طويلة وياقة واقفة زرقاء مع أزرار زرقاء وتحديد أزرق على جيب الصدر والأساور المطوية. تواصل معنا لطلب عرض سعر.",
    en: "White long-sleeve double-breasted chef jacket with royal blue stand collar, blue buttons, and blue piping on the chest pocket and turned cuffs. Contact us for a quote."
  },
  "/studio/chef-3.jpg": {
    ar: "جاكت شيف أبيض بأكمام طويلة وياقة واقفة سوداء مع أزرار سوداء وتحديد أسود على جيب الصدر والأساور المطوية. تواصل معنا لطلب عرض سعر.",
    en: "White long-sleeve double-breasted chef jacket with black stand collar, black buttons, and black piping on the chest pocket and turned cuffs. Contact us for a quote."
  },
  "/studio/chef-4.jpg": {
    ar: "جاكت شيف أسود فحمي بأكمام قصيرة وياقة واقفة وإغلاق مزدوج بأزرار حمراء وجيب على الكم. تواصل معنا لطلب عرض سعر.",
    en: "Charcoal-black short-sleeve double-breasted chef jacket with stand collar, red buttons, and sleeve pocket. Contact us for a quote."
  },
  "/studio/chef-5.jpg": {
    ar: "جاكت شيف أبيض ونبيتي بأكمام طويلة وياقة واقفة نبيتي وأساور بزرارين مع تطعيم جانبي نبيتي وخطوط تحديد صفراء. تواصل معنا لطلب عرض سعر.",
    en: "White and burgundy long-sleeve wrap-front chef jacket with burgundy stand collar, two-button burgundy cuffs, lower burgundy side panels, and yellow piping. Contact us for a quote."
  },
  "/studio/coveralls-1.jpg": {
    ar: "سالوبيت عمل أزرق رويال بحمالات كتف وجيوب جانبية مع أرجل طويلة. تواصل معنا لطلب عرض سعر.",
    en: "Royal blue full-length bib overall with shoulder straps and side pockets. Contact us for a quote."
  },
  "/studio/coveralls-2.jpg": {
    ar: "أفرول عمل قطعة واحدة أزرق رويال بأكمام طويلة وياقة مطوية مع تطعيم كحلي وخطوط فاتحة على الكتفين وجيبي صدر بغطاء وإغلاق أمامي مخفي. تواصل معنا لطلب عرض سعر.",
    en: "Royal blue long-sleeve one-piece coverall with fold-down collar, navy shoulder panels with light vertical piping, two flap chest pockets, and concealed front closure. Contact us for a quote."
  },
  "/studio/coveralls-3.jpg": {
    ar: "أفرول عمل قطعة واحدة رمادي فاتح بأكمام طويلة وياقة مفتوحة وأزرار أمامية وجيب صدر أيسر بغطاء وزر وأساور بأزرار. تواصل معنا لطلب عرض سعر.",
    en: "Light grey long-sleeve one-piece coverall with open fold-down collar, front button closure, buttoned flap left chest pocket, and buttoned cuffs. Contact us for a quote."
  },
  "/studio/coveralls-4.jpg": {
    ar: "أفرول عمل قطعة واحدة كحلي داكن بأكمام طويلة وياقة مفتوحة وإغلاق بأزرار أمامية وجيب صدر بغطاء وزر وأساور بأزرار. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy long-sleeve one-piece coverall with open fold-down collar, front button closure, buttoned flap chest pocket, and buttoned cuffs. Contact us for a quote."
  },
  "/studio/coveralls-5.jpg": {
    ar: "أفرول عمل قطعة واحدة كحلي داكن بأكمام طويلة وياقة مطوية وإغلاق أمامي مخفي وجيبي صدر بسوستة مع شرائط عاكسة على الكتفين والأكمام وأسفل الأرجل. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy long-sleeve one-piece coverall with fold-down collar, concealed front placket, two zipped chest pockets, and reflective stripes on shoulders, sleeves, and lower legs. Contact us for a quote."
  },
  "/studio/hi-vis-1.jpg": {
    ar: "جاكت عالي الوضوح أصفر فسفوري وأسود بأكمام طويلة وياقة واقفة وإغلاق أمامي مخفي بكبسون وجيوب صدر بغطاء مع شرائط عاكسة على الصدر والوسط والأكمام. تواصل معنا لطلب عرض سعر.",
    en: "Fluorescent yellow and black long-sleeve high-visibility jacket with stand collar, concealed snap front, chest flap pockets, and reflective stripes across chest, waist, and sleeves. Contact us for a quote."
  },
  "/studio/hi-vis-2.jpg": {
    ar: "طقم عمل عالي الوضوح (من الخلف): قميص برتقالي وكحلي بأكمام طويلة وشريطين عاكسين على الظهر والأكمام مع بنطلون كحلي بتحديد برتقالي على الجيب. تواصل معنا لطلب عرض سعر.",
    en: "Back view of two-piece high-visibility work set: orange and dark navy long-sleeve shirt with two reflective stripes across back and sleeves, paired with dark navy trousers with orange pocket trim. Contact us for a quote."
  },
  "/studio/hi-vis-3.jpg": {
    ar: "طقم عمل عالي الوضوح (من الأمام): قميص برتقالي وكحلي بأكمام طويلة وياقة كحلي وأزرار أمامية وجيبي صدر بغطاء وشرائط عاكسة مع بنطلون كحلي. تواصل معنا لطلب عرض سعر.",
    en: "Front view of two-piece high-visibility work set: orange and dark navy button-front long-sleeve shirt with navy collar, two flap chest pockets, and reflective stripes, paired with dark navy trousers. Contact us for a quote."
  },
  "/studio/hi-vis-4.jpg": {
    ar: "بولو شيرت عالي الوضوح أصفر فسفوري وكحلي بأكمام طويلة وياقة كحلي محددة وبندة بأزرار وجيب صدر وشريط عاكس عرضي. تواصل معنا لطلب عرض سعر.",
    en: "Fluorescent yellow and dark navy long-sleeve high-visibility polo shirt with dark trimmed collar, buttoned placket, chest pocket, and horizontal reflective stripe. Contact us for a quote."
  },
  "/studio/hi-vis-5.jpg": {
    ar: "طقم عالي الوضوح: جاكت برتقالي بكابيشون وأكمام طويلة وسوستة أمامية وجيب صدر بسوستة وشريط عاكس مع بنطلون كحلي بجيوب جانبية وشرائط عاكسة على الأرجل. تواصل معنا لطلب عرض سعر.",
    en: "High-visibility set: bright orange hooded long-sleeve zip jacket with chest zip pocket and waist reflective stripe, paired with dark navy cargo trousers with lower-leg reflective stripes. Contact us for a quote."
  },
  "/studio/hi-vis-6.jpg": {
    ar: "أفرول عمل قطعة واحدة أصفر فاتح وكحلي بأكمام طويلة وياقة كحلي وإغلاق أمامي بأزرار وجيبي صدر بغطاء وجيب كم مع شرائط عاكسة على الصدر. تواصل معنا لطلب عرض سعر.",
    en: "Light yellow-green and dark navy long-sleeve one-piece coverall with navy collar, buttoned front placket, flap chest pockets, sleeve pocket, and chest reflective stripes. Contact us for a quote."
  },
  "/studio/hi-vis-7.jpg": {
    ar: "سترة سلامة عاكسة بدون أكمام أصفر فسفوري وبرتقالي بفتحة رقبة V وسوستة أمامية وجيوب صدر وحامل كارت مع شرائط عاكسة رأسية وأفقية. تواصل معنا لطلب عرض سعر.",
    en: "Sleeveless fluorescent yellow and orange V-neck zip safety vest with chest pockets, clear ID holder, D-ring, and vertical and horizontal reflective stripes. Contact us for a quote."
  },
  "/studio/hi-vis-8.jpg": {
    ar: "فيست عالي الوضوح بدون أكمام أسود وأزرق رويال بياقة واقفة وسوستة أمامية وثلاثة جيوب علوية بغطاء وجيب سفلي بسوستة وشريطين عاكسين عرضيين. تواصل معنا لطلب عرض سعر.",
    en: "Sleeveless black and royal blue zip-front high-visibility vest with stand collar, three upper flap pockets, zipped lower pocket, and two horizontal reflective stripes. Contact us for a quote."
  },
  "/studio/jackets-1.jpg": {
    ar: "جاكت عمل كاكي بأكمام طويلة وياقة مطوية وإغلاق أمامي مخفي بزر سفلي وجيبي صدر بغطاء وزر وجيوب سفلية مع أستك جانبي في الوسط. تواصل معنا لطلب عرض سعر.",
    en: "Khaki long-sleeve work jacket with fold-down collar, concealed front closure with bottom button, two buttoned flap chest pockets, lower pockets, and elastic side hem. Contact us for a quote."
  },
  "/studio/jackets-2.jpg": {
    ar: "جاكت كحلي داكن سادة بأكمام طويلة وياقة واقفة وسوستة أمامية كاملة وجيوب جانبية وأساور مطاطية. تواصل معنا لطلب عرض سعر.",
    en: "Plain dark navy long-sleeve full-zip jacket with stand collar, side pockets, and fitted cuffs. Contact us for a quote."
  },
  "/studio/jackets-3.jpg": {
    ar: "جاكت أسود بأكمام طويلة وياقة واقفة وسوستة أمامية كاملة وجيوب جانبية وأساور بخطين أبيضين. تواصل معنا لطلب عرض سعر.",
    en: "Black long-sleeve full-zip jacket with stand collar, side pockets, and double white-striped cuffs. Contact us for a quote."
  },
  "/studio/jackets-4.jpg": {
    ar: "جاكت شتوي كحلي بكابيشون (عرض مفتوح) ببطانة داخلية مبطنة وسوستة أمامية وجيبي صدر بغطاء وشرائط عاكسة على الأكمام والبطانة الخلفية. تواصل معنا لطلب عرض سعر.",
    en: "Open view of dark navy hooded long-sleeve winter jacket with quilted dark inner lining, front zip, two flap chest pockets, and wide reflective stripes on sleeves and inner back. Contact us for a quote."
  },
  "/studio/jackets-5.jpg": {
    ar: "جاكت شتوي كحلي بكابيشون (عرض مغلق) بأكمام طويلة وسوستة أمامية كاملة وجيبي صدر بغطاء وكبسون وجيوب جانبية وشرائط عاكسة على الأكمام. تواصل معنا لطلب عرض سعر.",
    en: "Closed view of dark navy hooded long-sleeve winter jacket with full front zip, two snap-flap chest pockets, two side pockets, and wide reflective stripes on both sleeves. Contact us for a quote."
  },
  "/studio/jackets-6.jpg": {
    ar: "جاكت شتوي أسود مبطن بكابيشون (عرض مفتوح) ببطانة داخلية كحلي وسوستة أمامية وشرائط عاكسة على الأكمام والداخل. تواصل معنا لطلب عرض سعر.",
    en: "Open view of black quilted hooded long-sleeve jacket with dark navy inner lining, front zip, and reflective stripes on sleeves and inner back. Contact us for a quote."
  },
  "/studio/jackets-7.jpg": {
    ar: "جاكت شتوي أسود مبطن بخياطة أفقية وكابيشون (عرض مغلق) بسوستة أمامية كاملة وجيبين جانبيين وشرائط عاكسة عريضة على الأكمام. تواصل معنا لطلب عرض سعر.",
    en: "Closed view of black horizontally quilted hooded long-sleeve jacket with full front zip, two side pockets, and wide reflective stripes on both sleeves. Contact us for a quote."
  },
  "/studio/jackets-8.jpg": {
    ar: "جاكت شتوي أسود بكابيشون (من الأمام) بتطعيم أحمر على الكتفين وسوستة أمامية كاملة وخطوط عاكسة رفيعة على الصدر والجانبين وأساور بأستك. تواصل معنا لطلب عرض سعر.",
    en: "Front view of black hooded long-sleeve zip jacket with red shoulder panels, thin chest and side reflective piping, and elastic cuffs. Contact us for a quote."
  },
  "/studio/jackets-9.jpg": {
    ar: "جاكت شتوي أسود بكابيشون (من الخلف) بتطعيم أحمر بعرض أعلى الظهر وأكمام طويلة بأساور أستك. تواصل معنا لطلب عرض سعر.",
    en: "Back view of black hooded long-sleeve jacket with red upper back yoke panel and elastic cuffs. Contact us for a quote."
  },
  "/studio/jackets-10.jpg": {
    ar: "جاكت كحلي بكابيشون ورباط عنق (من الأمام) بأكمام طويلة وسوستة أمامية وجيوب جانبية وشرائط عاكسة على الأكمام. تواصل معنا لطلب عرض سعر.",
    en: "Front view of dark navy hooded long-sleeve zip jacket with drawstring hood, side pockets, and reflective stripes around both sleeves. Contact us for a quote."
  },
  "/studio/jackets-11.jpg": {
    ar: "جاكت كحلي بكابيشون (من الخلف) بأكمام طويلة وشرائط عاكسة على الذراعين. تواصل معنا لطلب عرض سعر.",
    en: "Back view of dark navy hooded long-sleeve jacket with reflective stripes around both sleeves. Contact us for a quote."
  },
  "/studio/polos-tees-1.jpg": {
    ar: "تيشيرت بولو رمادي فحمي بأكمام طويلة وياقة مطوية وبندة بثلاثة أزرار بيضاء. تواصل معنا لطلب عرض سعر.",
    en: "Charcoal grey long-sleeve polo shirt with fold-down collar and three-button placket. Contact us for a quote."
  },
  "/studio/polos-tees-2.jpg": {
    ar: "تيشيرت بولو أزرق سماوي بأكمام طويلة وياقة مطوية وبندة بزرارين وأساور مطاطية. تواصل معنا لطلب عرض سعر.",
    en: "Light blue long-sleeve polo shirt with fold-down collar, two-button placket, and ribbed cuffs. Contact us for a quote."
  },
  "/studio/polos-tees-3.jpg": {
    ar: "تيشيرت بولو كحلي داكن سادة بأكمام طويلة وياقة (عرض خلفي). تواصل معنا لطلب عرض سعر.",
    en: "Back view of plain dark navy long-sleeve collared polo shirt. Contact us for a quote."
  },
  "/studio/sets-1.jpg": {
    ar: "طقم يونيفورم قطعتين: تيونيك بيج بأكمام قصيرة وياقة واقفة وبندة كحلي بثلاثة أزرار مع بنطلون كحلي بأستك وسط وجيب خلفي وشريط جانبي فاتح. تواصل معنا لطلب عرض سعر.",
    en: "Two-piece uniform set: beige short-sleeve mandarin-collar top with dark navy collar and three-button placket, paired with dark navy elastic-waist trousers with back pocket and light side stripe. Contact us for a quote."
  },
  "/studio/sets-2.jpg": {
    ar: "طقم يونيفورم قطعتين: تيونيك تركواز بأكمام قصيرة وياقة واقفة وبندة زرقاء بثلاثة أزرار مع بنطلون كحلي بأستك وسط وجيب خلفي وشريط جانبي تركواز. تواصل معنا لطلب عرض سعر.",
    en: "Two-piece uniform set: turquoise short-sleeve mandarin-collar top with blue collar and three-button placket, paired with dark navy elastic-waist trousers with back pocket and turquoise side stripe. Contact us for a quote."
  },
  "/studio/sets-3.jpg": {
    ar: "طقم يونيفورم قطعتين نبيتي (عرض خلفي): توب بأكمام طويلة وتحديد مزخرف على الياقة مع بنطلون نبيتي بشريط جانبي فاتح. تواصل معنا لطلب عرض سعر.",
    en: "Back view of burgundy two-piece uniform set: long-sleeve top with patterned collar trim and matching burgundy trousers with a light side stripe. Contact us for a quote."
  },
  "/studio/shirts-1.jpg": {
    ar: "قميص يونيفورم كحلي داكن بأكمام طويلة وياقة واقفة وإغلاق أمامي مخفي وتفصيلة شريط مائل على الصدر. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy long-sleeve stand-collar uniform shirt with concealed front placket and angled chest trim detail. Contact us for a quote."
  },
  "/studio/shirts-2.jpg": {
    ar: "قميص يونيفورم كحلي داكن بأكمام طويلة وياقة واقفة وإغلاق جانبي متداخل مع خطوط تحديد بيضاء رأسية وتحديد أبيض على جيب الصدر. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy long-sleeve wrap-front uniform shirt with stand collar, vertical white side piping, and white chest pocket trim. Contact us for a quote."
  },
  "/studio/shirts-3.jpg": {
    ar: "قميص يونيفورم كحلي بأكمام قصيرة مطوية وياقة واقفة وإغلاق جانبي بأربعة أزرار وجيب صدر أيسر. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy short-sleeve stand-collar uniform shirt with folded cuffs, asymmetrical four-button front closure, and left chest pocket. Contact us for a quote."
  },
  "/studio/shirts-4.jpg": {
    ar: "قميص يونيفورم أسود بأكمام قصيرة وياقة مفتوحة بإغلاق أزرار أمامية وتحديد أبيض على الياقة وأطراف الأكمام. تواصل معنا لطلب عرض سعر.",
    en: "Black short-sleeve open-collar uniform shirt with front button closure and white piping along the collar and sleeve edges. Contact us for a quote."
  },
  "/studio/shirts-5.jpg": {
    ar: "قميص تيونيك رمادي فحمي بأكمام قصيرة وياقة V مفتوحة بنفسجية وتحديد بنفسجي على الأكمام وجيبين أماميين سفليين. تواصل معنا لطلب عرض سعر.",
    en: "Charcoal short-sleeve V-neck uniform tunic with purple open lapel collar, purple sleeve cuffs, and two lower front pockets. Contact us for a quote."
  },
  "/studio/sweaters-1.jpg": {
    ar: "بلوفر يونيفورم أسود بأكمام طويلة وياقة V وحواف مضلعة عند الرقبة والأساور والوسط. تواصل معنا لطلب عرض سعر.",
    en: "Black long-sleeve V-neck uniform sweater with ribbed collar, cuffs, and hem. Contact us for a quote."
  },
  "/studio/sweaters-2.jpg": {
    ar: "بلوفر يونيفورم رمادي غامق بأكمام طويلة وياقة V وحواف مضلعة عند الرقبة والأساور والوسط. تواصل معنا لطلب عرض سعر.",
    en: "Dark grey long-sleeve V-neck uniform sweater with ribbed collar, cuffs, and hem. Contact us for a quote."
  },
  "/studio/sweaters-3.jpg": {
    ar: "بلوفر يونيفورم أزرق بترولي فاتح بأكمام طويلة وياقة V وأساور وحافة سفلية مضلعة. تواصل معنا لطلب عرض سعر.",
    en: "Teal-blue long-sleeve V-neck uniform pullover with ribbed collar, cuffs, and bottom hem. Contact us for a quote."
  },
  "/studio/vests-1.jpg": {
    ar: "فيست عملي بدون أكمام بلون كاكي بياقة V وسوستة أمامية كاملة وجيبي صدر بغطاء وحلقات D وجيبين سفليين كبيرين بغطاء وجيوب وسط بسوستة. تواصل معنا لطلب عرض سعر.",
    en: "Sleeveless khaki multi-pocket utility vest with V-neck, full front zip, two flap chest pockets with D-rings, two large lower flap pockets, and zippered waist pockets. Contact us for a quote."
  },
  "/studio/jackets-d1.jpg": {
    ar: "جاكت شتوي برتقالي بكابيشون (عرض خلفي) بأكمام طويلة وشرائط عاكسة أفقية على أسفل الظهر والأكمام مع طباعة شعار على الظهر. تواصل معنا لطلب عرض سعر.",
    en: "Back view of orange hooded long-sleeve winter jacket with horizontal reflective stripes on lower back and sleeves and back emblem print. Contact us for a quote."
  },
  "/studio/jackets-d2.jpg": {
    ar: "جاكت عمل كحلي وأصفر بأكمام طويلة وياقة واقفة صفراء وإغلاق أمامي مخفي وجيبي صدر بغطاء وأزرار وتطعيم أصفر على الجيوب. تواصل معنا لطلب عرض سعر.",
    en: "Dark navy and yellow long-sleeve work jacket with yellow stand collar, concealed front placket, and two buttoned flap chest pockets with yellow trim. Contact us for a quote."
  },
  "/studio/coveralls-d1.jpg": {
    ar: "أفرول عمل قطعة واحدة برتقالي بأكمام طويلة وياقة مطوية وإغلاق أمامي مخفي وجيوب صدر مع شرائط عاكسة على الكتفين والأكمام وأسفل الأرجل وشعار على الصدر. تواصل معنا لطلب عرض سعر.",
    en: "Orange long-sleeve one-piece coverall with fold-down collar, concealed front closure, chest pockets, reflective stripes on shoulders, sleeves, and lower legs, and chest emblem. Contact us for a quote."
  },
  "/studio/vests-d1.jpg": {
    ar: "فيست مبطن رمادي فاتح بدون أكمام بخياطة أفقية وياقة واقفة وسوستة أمامية وجيوب جانبية (عرض أمامي وخلفي مع تطريز شعار). تواصل معنا لطلب عرض سعر.",
    en: "Light grey sleeveless quilted vest with horizontal stitching, stand collar, front zip, and side pockets (front and back view with embroidered emblem). Contact us for a quote."
  },
  "/studio/shirts-d1.jpg": {
    ar: "قميص يونيفورم أسود فحمي بأكمام طويلة وياقة واقفة وإغلاق جانبي بأزرار معدنية وجيب كم مع تطريز شعار على الكم. تواصل معنا لطلب عرض سعر.",
    en: "Charcoal-black long-sleeve stand-collar uniform shirt with asymmetrical metal button closure, sleeve pocket, and embroidered sleeve emblem. Contact us for a quote."
  },
  "/studio/shirts-d2.jpg": {
    ar: "طقم يونيفورم أزرق رويال قطعتين: قميص بأكمام طويلة وياقة واقفة وتحديد أصفر على الياقة والمرد والأكمام مع أزرار أمامية وشعار مطرز على الصدر وبنطلون أزرق مطابق. تواصل معنا لطلب عرض سعر.",
    en: "Royal blue two-piece uniform set: long-sleeve stand-collar shirt with yellow piping on collar, placket, and cuffs, front buttons, embroidered chest crest, and matching blue trousers. Contact us for a quote."
  },
  "/studio/shirts-d3.jpg": {
    ar: "قميص جاكت بيج فاتح بأكمام طويلة وياقة واقفة وإغلاق أمامي مخفي بتحديد أسود على الياقة والمرد وجيب الصدر والأساور المشقوقة مع شعار مطرز على الصدر. تواصل معنا لطلب عرض سعر.",
    en: "Light beige long-sleeve stand-collar uniform jacket-shirt with concealed placket, black piping on collar, front edge, chest pocket, and split cuffs, with embroidered chest emblem. Contact us for a quote."
  },
  "/studio/polos-tees-d1.jpg": {
    ar: "تيشيرت بولو بنفسجي بأكمام طويلة وياقة مطوية وبندة بزرارين وأساور مطاطية مع شعار مطرز على الصدر والكم. تواصل معنا لطلب عرض سعر.",
    en: "Purple long-sleeve polo shirt with fold-down collar, two-button placket, ribbed cuffs, and embroidered emblems on chest and sleeve. Contact us for a quote."
  },
  "/ai/medical-1.jpg": {
    ar: "صورة توضيحية — طقم سكراب طبي كحلي سادة بياقة V وأكمام قصيرة وجيبين أماميين سفليين مع بنطلون مطابق. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain navy blue V-neck short-sleeve medical scrub top with two lower front pockets and matching trousers. Contact us for a quote."
  },
  "/ai/doctors-1.jpg": {
    ar: "صورة توضيحية — بالطو أطباء أبيض سادة بأكمام طويلة وياقة مفتوحة وأزرار أمامية وجيب صدر وجيبين سفليين. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain white long-sleeve doctor lab coat with notched lapel collar, front buttons, chest pocket, and two lower hip pockets. Contact us for a quote."
  },
  "/ai/nursing-1.jpg": {
    ar: "صورة توضيحية — طقم تمريض أزرق سماوي سادة بياقة V وأكمام قصيرة وجيب صدر وجيبين سفليين مع بنطلون مطابق. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain light-blue short-sleeve V-neck nursing scrub top with chest and lower pockets and matching trousers. Contact us for a quote."
  },
  "/ai/cafe-1.jpg": {
    ar: "صورة توضيحية — مريلة باريستا رمادي داكن بحمالات كتف وجيب أمامي كبير فوق قميص أسود بأكمام قصيرة وياقة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain dark charcoal barista bib apron with adjustable shoulder straps and large front pocket over a plain black short-sleeve collared shirt. Contact us for a quote."
  },
  "/ai/school-1.jpg": {
    ar: "صورة توضيحية — زي مدرسي سادة: تيشيرت بولو أزرق فاتح بأكمام قصيرة وياقة مع بنطلون كحلي سادة بدون شعارات. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain unbranded school uniform set: light-blue short-sleeve collared polo shirt with plain navy trousers. Contact us for a quote."
  },
  "/ai/pants-1.jpg": {
    ar: "صورة توضيحية — بنطلون عمل كارجو كحلي داكن سادة بجيوب جانبية بغطاء وجيوب أمامية وإغلاق بزر وسوستة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain dark navy cargo work trousers with flapped side bellows pockets, front pockets, and button-and-zip closure. Contact us for a quote."
  },
  "/ai/bib-apron-1.jpg": {
    ar: "صورة توضيحية — مريلة صدر سوداء سادة بحمالة رقبة ورباط وسط وجيب أمامي كبير. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain black full bib apron with neck strap, waist ties, and large front pocket. Contact us for a quote."
  },
  "/ai/waist-apron-1.jpg": {
    ar: "صورة توضيحية — إيبرون وسط أسود سادة برباط وسط طويل وجيبين أماميين. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain black half-length waist apron with long waist ties and two front pockets. Contact us for a quote."
  },
  "/ai/custom-1.jpg": {
    ar: "صورة توضيحية — طقم يونيفورم سادة كحلي داكن: قميص بأكمام طويلة وياقة وأزرار أمامية وجيبي صدر بغطاء مع بنطلون عمل مطابق. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain dark navy two-piece uniform set: long-sleeve collared button-front work shirt with two flap chest pockets and matching straight-leg trousers. Contact us for a quote."
  },
  "/ai/accessories-1.jpg": {
    ar: "صورة توضيحية — كاب يونيفورم كحلي داكن سادة مع حزام أمن أسود بتوكة معدنية سوداء. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain dark navy uniform cap alongside a plain black webbed security belt with a matte black metal buckle. Contact us for a quote."
  },
  "/ai/ai-security-jacket.jpg": {
    ar: "صورة توضيحية — جاكت أمن كحلي داكن بأكمام طويلة وياقة واقفة بسوستة وإغلاق أمامي مخفي، كتافات بأزرار، وجيبي صدر بغطاء وزر وجيوب جانبية مع بنطلون أسود سادة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Dark navy long-sleeve security jacket with stand zip collar, concealed front placket, shoulder epaulets, two buttoned flap chest pockets, and side pockets paired with plain black trousers. Contact us for a quote."
  },
  "/ai/ai-nurse.jpg": {
    ar: "صورة توضيحية — طقم سكراب تمريض أزرق بترولي سادة بياقة V وأكمام قصيرة وجيبين أماميين سفليين مع بنطلون مطابق بجيوب جانبية. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain teal short-sleeve V-neck nursing scrub top with two lower front patch pockets paired with matching teal trousers with side pockets. Contact us for a quote."
  },
  "/ai/ai-chef.jpg": {
    ar: "صورة توضيحية — طقم شيف: جاكت شيف أبيض سادة بأكمام طويلة وأساور مطوية وياقة واقفة وصفين أزرار بيضاء وجيب كم، مع إيبرون وسط أسود وبنطلون أسود. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain white long-sleeve double-breasted chef jacket with stand collar, white buttons, turned cuffs, and sleeve pocket, paired with a black waist apron and black trousers. Contact us for a quote."
  },
  "/ai/ai-coverall.jpg": {
    ar: "صورة توضيحية — أفرول عمل قطعة واحدة رمادي داكن بأكمام طويلة وياقة مطوية وإغلاق أمامي مخفي وجيبي صدر بغطاء وجيب كم مع شرائط عاكسة على الصدر والأكمام وأسفل الأرجل. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Dark grey long-sleeve one-piece work coverall with fold-down collar, concealed front placket, two flap chest pockets, sleeve pocket, and reflective stripes across chest, sleeves, and lower legs. Contact us for a quote."
  },
  "/ai/ai-waiter.jpg": {
    ar: "صورة توضيحية — طقم ويتر ومطاعم رسمي: قميص أبيض بأكمام طويلة وياقة مع فيست أسود بخمسة أزرار وجيبين أماميين وبابيون أسود وبنطلون أسود سادة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Formal waiter uniform set: plain white long-sleeve collared shirt with a five-button black waistcoat, black bow tie, and plain black trousers. Contact us for a quote."
  },
  "/ai/medical-2.jpg": {
    ar: "صورة توضيحية — طقم سكراب طبي أخضر زمردي سادة بياقة V وأكمام قصيرة وجيب صدر أيسر وجيبين أماميين سفليين مع بنطلون مستقيم مطابق. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain emerald-teal short-sleeve V-neck medical scrub top with left chest pocket and two lower patch pockets paired with matching straight-leg trousers. Contact us for a quote."
  },
  "/ai/medical-3.jpg": {
    ar: "صورة توضيحية — طقم سكراب طبي نبيتي داكن سادة بياقة V متداخلة وأكمام قصيرة وجيبين أماميين سفليين مع بنطلون كارجو مطابق بجيوب جانبية بغطاء. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain deep burgundy short-sleeve V-neck scrub top with crossover trim and two lower pockets paired with matching burgundy cargo scrub trousers. Contact us for a quote."
  },
  "/ai/doctors-2.jpg": {
    ar: "صورة توضيحية — بالطو كشف أبيض قصير سادة بأكمام طويلة وياقة مفتوحة وثلاثة أزرار أمامية وجيب صدر وجيبين سفليين. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain white mid-thigh consultation doctor coat with notched lapel, three front buttons, left chest pocket, and two lower hip pockets. Contact us for a quote."
  },
  "/ai/doctors-3.jpg": {
    ar: "صورة توضيحية — بالطو أطباء أبيض سادة بأكمام طويلة وياقة واقفة ومرد إغلاق أمامي مخفي وجيب صدر وجيبين سفليين. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain white long-sleeve doctor lab coat with mandarin stand collar, concealed front placket, chest pocket, and two lower pockets. Contact us for a quote."
  },
  "/ai/nursing-3.jpg": {
    ar: "صورة توضيحية — طقم تمريض: تونيك أبيض بأكمام قصيرة وياقة V وتحديد كحلي على الياقة والجيبين السفليين مع بنطلون كحلي مستقيم. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Crisp white short-sleeve V-neck nursing tunic with dark navy trim along the neckline and two lower pockets, paired with dark navy straight trousers. Contact us for a quote."
  },
  "/ai/nursing-4.jpg": {
    ar: "صورة توضيحية — طقم سكراب تمريض لافندر فاتح سادة بياقة V وأكمام قصيرة وجيب صدر وجيبين سفليين مع بنطلون مطابق برباط وسط. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain soft lavender short-sleeve V-neck nursing scrub top with chest and lower pockets paired with matching drawstring trousers. Contact us for a quote."
  },
  "/ai/cafe-3.jpg": {
    ar: "صورة توضيحية — مريلة باريستا زيتوني سادة بحمالة رقبة قابلة للضبط ورباط وسط وجيب أمامي مقسم فوق تيشيرت بولو رمادي فحمي بأكمام قصيرة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain olive-green barista bib apron with adjustable neck strap, waist ties, and divided front pocket over a plain charcoal short-sleeve polo shirt. Contact us for a quote."
  },
  "/ai/school-2.jpg": {
    ar: "صورة توضيحية — زي مدرسي سادة بدون شعارات: قميص أبيض بأكمام قصيرة وياقة وأزرار أمامية مع جيبة رمادي داكن بكسرات منتظمة. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain unbranded school uniform set: crisp white short-sleeve collared button-up shirt with a dark grey box-pleated skirt. Contact us for a quote."
  },
  "/ai/school-3.jpg": {
    ar: "صورة توضيحية — زي مدرسي شتوي سادة بدون شعارات: بلوفر تريكو كحلي داكن بياقة V فوق قميص أبيض بياقة مع بنطلون رمادي مستقيم. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain unbranded winter school uniform: dark navy V-neck knit pullover sweater layered over a plain white collared shirt with medium-grey straight trousers. Contact us for a quote."
  },
  "/ai/pants-2.jpg": {
    ar: "صورة توضيحية — بنطلون يونيفورم كلاسيك أسود سادة بقصة مستقيمة وعراوي حزام وجيوب أمامية مائلة وكسرة أمامية. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain black classic straight-leg uniform trousers with belt loops, front slant pockets, and crisp front creases. Contact us for a quote."
  },
  "/ai/waist-apron-2.jpg": {
    ar: "صورة توضيحية — إيبرون وسط طويل (بيسترو) نبيتي داكن سادة برباط وسط طويل وجيبين أماميين. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain deep burgundy long bistro waist apron with waist tie straps and two front pockets. Contact us for a quote."
  },
  "/ai/waist-apron-3.jpg": {
    ar: "صورة توضيحية — إيبرون وسط قصير رمادي فحمي سادة برباط وسط وثلاثة جيوب أمامية عملية. تواصل معنا لطلب عرض سعر.",
    en: "Illustrative image — Plain charcoal-grey short server waist apron with waist ties and three front utility pockets. Contact us for a quote."
  }
};

export function getStudioCaption(src: string, lang: Lang): string | undefined {
  const normalized = src.replace(/^\/studio-enhanced\//, "/studio/");
  const entry = studioDescriptions[normalized] ?? studioDescriptions[src];
  if (!entry) return undefined;
  return lang === "ar" ? entry.ar : entry.en;
}
