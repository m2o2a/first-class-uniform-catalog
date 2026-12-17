// غيّر الدومين هنا لما يبقى عندك دومين خاص (مثلاً https://firstclass-uniform.com)
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://first-class-uniform-catalog.vercel.app";

// روابط السوشيال — بتتحط في Vercel كـ Environment Variables (من غير ما نخترع لينكات).
// لو فاضية مش بتظهر في الفوتر ولا في بيانات جوجل.
export const social = {
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || ""
};
export const sameAs = Object.values(social).filter(Boolean);
