import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "عرض سعر رسمي",
  description: "إنشاء عرض سعر رسمي من فرست كلاس لليونيفورم جاهز للطباعة أو الحفظ PDF.",
  robots: { index: false, follow: false }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
