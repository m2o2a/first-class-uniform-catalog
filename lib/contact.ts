export const phones = ["01149631070", "01202997878", "01092218301"];
export const landline = "0242209841";

// لوكيشن المصنع على جوجل ماب
export const mapsLink = "https://maps.app.goo.gl/VVQMgKGbzmixdcE76";

// Env-gated Facebook page URL — shown ONLY when NEXT_PUBLIC_FACEBOOK_URL is set to a valid http(s) URL.
const rawFacebookUrl = (process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "").trim();
export const facebookUrl: string | null = /^https?:\/\/.+/i.test(rawFacebookUrl)
  ? rawFacebookUrl
  : null;

// WhatsApp = رقم بوت المبيعات (بيرد على طول)؛ الاتصال بيفضل على أرقام المصنع (phones[0])
export const whatsappNumber = "201092218301";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(number: string) {
  return `tel:${number.replace(/\D/g, "")}`;
}
