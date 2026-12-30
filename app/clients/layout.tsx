import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "عملاؤنا والقطاعات",
  description: "القطاعات التي تصنّع لها فرست كلاس لليونيفورم في مصر منذ 2009: الأمن والمستشفيات والفنادق والمطاعم والنظافة والبترول والمصانع.",
  path: "/clients"
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
