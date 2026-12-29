import AllProductsGrid from "@/components/AllProductsGrid";
import { listAllProductsByCategory } from "@/lib/product-photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "كل منتجات اليونيفورم",
  description:
    "كل صور منتجات فرست كلاس لليونيفورم في صفحة واحدة، مقسمة حسب القطاع والصنف — اختار الموديل، خصّص اللون واللوجو، واطلب عرض سعر أو عينة.",
  path: "/all-products"
});

export default function AllProductsPage() {
  return <AllProductsGrid data={listAllProductsByCategory()} />;
}
