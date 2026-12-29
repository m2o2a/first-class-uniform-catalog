// Env-gated Meta Pixel helper.
// Loads and tracks ONLY when NEXT_PUBLIC_META_PIXEL_ID is set to a valid numeric ID.
// Never sends personal data (names, phones, emails, addresses, or message text).

const rawPixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();

export const META_PIXEL_ID: string | null = /^\d{5,20}$/.test(rawPixelId) ? rawPixelId : null;
export const isMetaPixelEnabled = META_PIXEL_ID !== null;

type MetaStandardEvent = "PageView" | "Contact" | "Lead";

declare global {
  interface Window {
    fbq?: (command: string, eventOrId: string) => void;
    _fbq?: unknown;
  }
}

function trackStandardEvent(event: MetaStandardEvent) {
  if (!isMetaPixelEnabled || typeof window === "undefined") return;
  if (typeof window.fbq !== "function") return;
  window.fbq("track", event);
}

export function trackMetaPageView() {
  trackStandardEvent("PageView");
}

export function trackMetaContact() {
  trackStandardEvent("Contact");
}

export function trackMetaLead() {
  trackStandardEvent("Lead");
}
