import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";
import { categoryPreviewPhotos } from "@/lib/product-photos";

export const metadata = pageMetadata({
  title: "تصنيع يونيفورم وزي موحد في مصر | فرست كلاس لليونيفورم",
  description:
    "مصنع فرست كلاس لتصنيع اليونيفورم والزي الموحد في مصر منذ 2009 — يونيفورم أمن، مطاعم، مستشفيات، فنادق، مصانع، مدارس وشركات بتطريز اللوجو. اطلب عرض سعر أو عينة.",
  path: "/",
  absoluteTitle: true
});

export default function Home() {
  return <HomePage previewPhotos={categoryPreviewPhotos(4)} />;
}
