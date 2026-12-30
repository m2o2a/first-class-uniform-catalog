import { NextRequest } from "next/server";
import sharp from "sharp";

// نفس الصورة بس بلوجو فرست كلاس في الركن — بنستخدمها لصور فيسبوك وإنستجرام اللي
// الوكيل (AGENT_SETUP.md) بينشرها. الصورة الأصلية بتتسحب من GitHub (متاحة فوراً
// بعد الرفع قبل ما الموقع يخلّص نشر)، واللوجو من الموقع نفسه.
// مسموح بس: studio/ و studio-enhanced/ و ai/ و incoming/ (ملفات jpg) — مفيش أي مسار تاني.
export const runtime = "nodejs";

const RAW = "https://raw.githubusercontent.com/m2o2a/first-class-uniform-catalog/main/public/";
function allowed(p: string) {
  return /^(studio|studio-enhanced|ai|incoming)\/[A-Za-z0-9._-]+\.jpg$/.test(p) && !p.includes("..");
}

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams.get("p") || "";
  if (!allowed(p)) return new Response("not found", { status: 404 });

  try {
    const [srcRes, logoRes] = await Promise.all([
      fetch(RAW + p),
      fetch(new URL("/logo/logo-mark.png", req.nextUrl.origin))
    ]);
    if (!srcRes.ok || !logoRes.ok) return new Response("source not available", { status: 404 });

    const base = sharp(Buffer.from(await srcRes.arrayBuffer())).rotate();
    const { width = 800, height = 800 } = await base.metadata();
    const d = Math.max(64, Math.round(width * 0.14)); // قطر الدايرة
    const margin = Math.round(width * 0.03);
    const logo = await sharp(Buffer.from(await logoRes.arrayBuffer()))
      .resize(Math.round(d * 0.78), Math.round(d * 0.78), { fit: "inside" })
      .toBuffer();
    const badge = await sharp(
      Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="white" fill-opacity="0.88"/></svg>`)
    )
      .composite([{ input: logo, gravity: "centre" }])
      .png()
      .toBuffer();

    const out = await base
      .composite([{ input: badge, left: Math.max(0, width - d - margin), top: Math.max(0, height - d - margin) }])
      .jpeg({ quality: 86 })
      .toBuffer();

    return new Response(new Uint8Array(out), {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=86400" }
    });
  } catch (e) {
    console.error("[branded]", e);
    return new Response("error", { status: 500 });
  }
}
