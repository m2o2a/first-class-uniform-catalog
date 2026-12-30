// غيّر الدومين هنا لما يبقى عندك دومين خاص (مثلاً https://firstclass-uniform.com)
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://first-class-uniform-catalog.vercel.app";

// حساب الإنستجرام (اختياري) — NEXT_PUBLIC_INSTAGRAM_URL في Vercel. لو فاضي مش بيظهر في الفوتر ولا في بيانات جوجل.
const rawInstagramUrl = (process.env.NEXT_PUBLIC_INSTAGRAM_URL || "").trim();
export const instagramUrl: string | null = /^https?:\/\/.+/i.test(rawInstagramUrl) ? rawInstagramUrl : null;
