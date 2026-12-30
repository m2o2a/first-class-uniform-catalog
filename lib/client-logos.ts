import type { Sector } from "@/lib/sectors";

export type ClientLogo = {
  id: string;
  src: string;
  altAr: string;
  altEn: string;
  /** Set ONLY when the client's sector is clearly known and verified. */
  sector?: Sector["key"];
};

/**
 * Verified client logos extracted directly from owner-supplied sheets/files
 * (stored in public/clients/logos/ as uniform clean crops, never redrawn or AI-generated).
 *
 * Note: The original public/clients/clients-sheet-1.jpg and clients-sheet-2.jpg
 * moved to _review/clients/ contained company profile text and a vendor registration
 * form (0 client logos). Add cropped logo entries here once real client logo sheets
 * or files are supplied.
 */
export const clientLogos: ClientLogo[] = [];
