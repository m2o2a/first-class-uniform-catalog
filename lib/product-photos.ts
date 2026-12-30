import fs from "fs";
import path from "path";
import { categories, type Category } from "@/lib/categories";

// Trusted First Class studio photos (originals in public/studio, enhanced copies in public/studio-enhanced).
// Strict garment-type mapping: never substitute a photo of a different garment type.
const STUDIO_FILES_BY_CATEGORY: Record<string, string[]> = {
  jackets: [
    "jackets-1.jpg",
    "jackets-2.jpg",
    "jackets-3.jpg",
    "jackets-4.jpg",
    "jackets-5.jpg",
    "jackets-6.jpg",
    "jackets-7.jpg",
    "jackets-8.jpg",
    "jackets-9.jpg",
    "jackets-10.jpg",
    "jackets-11.jpg",
    "jackets-d1.jpg",
    "jackets-d2.jpg"
  ],
  coveralls: [
    "coveralls-1.jpg",
    "coveralls-2.jpg",
    "coveralls-3.jpg",
    "coveralls-4.jpg",
    "coveralls-5.jpg",
    "coveralls-d1.jpg"
  ],
  "hi-vis": [
    "hi-vis-1.jpg",
    "hi-vis-2.jpg",
    "hi-vis-3.jpg",
    "hi-vis-4.jpg",
    "hi-vis-5.jpg",
    "hi-vis-6.jpg",
    "hi-vis-7.jpg",
    "hi-vis-8.jpg",
    "jackets-d1.jpg"
  ],
  chef: ["chef-1.jpg", "chef-2.jpg", "chef-3.jpg", "chef-4.jpg", "chef-5.jpg"],
  shirts: [
    "shirts-1.jpg",
    "shirts-2.jpg",
    "shirts-3.jpg",
    "shirts-4.jpg",
    "shirts-5.jpg",
    "shirts-d1.jpg",
    "shirts-d2.jpg",
    "shirts-d3.jpg"
  ],
  polo: ["polos-tees-1.jpg", "polos-tees-2.jpg", "polos-tees-3.jpg", "polos-tees-d1.jpg"],
  tshirts: ["polos-tees-1.jpg", "polos-tees-2.jpg", "polos-tees-3.jpg", "polos-tees-d1.jpg"],
  safety: [
    "hi-vis-1.jpg",
    "hi-vis-2.jpg",
    "hi-vis-3.jpg",
    "hi-vis-4.jpg",
    "hi-vis-5.jpg",
    "hi-vis-6.jpg",
    "hi-vis-7.jpg",
    "hi-vis-8.jpg",
    "jackets-d1.jpg",
    "vests-1.jpg",
    "vests-d1.jpg"
  ],
  construction: [
    "vests-1.jpg",
    "vests-d1.jpg",
    "hi-vis-1.jpg",
    "hi-vis-2.jpg",
    "hi-vis-3.jpg",
    "hi-vis-4.jpg",
    "hi-vis-5.jpg",
    "hi-vis-6.jpg",
    "hi-vis-7.jpg",
    "hi-vis-8.jpg"
  ],
  petroleum: [
    "coveralls-1.jpg",
    "coveralls-2.jpg",
    "coveralls-3.jpg",
    "coveralls-4.jpg",
    "coveralls-5.jpg",
    "coveralls-d1.jpg",
    "hi-vis-1.jpg",
    "hi-vis-2.jpg",
    "hi-vis-3.jpg",
    "hi-vis-4.jpg",
    "hi-vis-5.jpg",
    "hi-vis-6.jpg",
    "hi-vis-7.jpg",
    "hi-vis-8.jpg"
  ],
  factory: [
    "coveralls-1.jpg",
    "coveralls-2.jpg",
    "coveralls-3.jpg",
    "coveralls-4.jpg",
    "coveralls-5.jpg",
    "coveralls-d1.jpg",
    "jackets-d2.jpg",
    "sets-1.jpg",
    "sets-2.jpg",
    "sets-3.jpg"
  ],
  cleaning: ["sets-1.jpg", "sets-2.jpg", "sets-3.jpg", "shirts-d2.jpg"],
  restaurant: [
    "chef-1.jpg",
    "chef-2.jpg",
    "chef-3.jpg",
    "chef-4.jpg",
    "chef-5.jpg",
    "shirts-1.jpg",
    "shirts-2.jpg",
    "shirts-3.jpg",
    "shirts-4.jpg",
    "shirts-d1.jpg",
    "shirts-d3.jpg"
  ],
  hotel: [
    "sets-1.jpg",
    "sets-2.jpg",
    "sets-3.jpg",
    "shirts-1.jpg",
    "shirts-2.jpg",
    "shirts-3.jpg",
    "shirts-4.jpg",
    "shirts-5.jpg",
    "shirts-d2.jpg",
    "shirts-d3.jpg"
  ],
  corporate: [
    "sweaters-1.jpg",
    "sweaters-2.jpg",
    "sweaters-3.jpg",
    "polos-tees-1.jpg",
    "polos-tees-2.jpg",
    "polos-tees-3.jpg",
    "polos-tees-d1.jpg"
  ],
  security: [
    "jackets-4.jpg",
    "jackets-5.jpg",
    "jackets-6.jpg",
    "jackets-7.jpg",
    "jackets-8.jpg",
    "jackets-9.jpg",
    "jackets-10.jpg",
    "jackets-11.jpg",
    "vests-1.jpg",
    "vests-d1.jpg"
  ]
};

// Illustrative AI garment/uniform photos (public/ai/*).
// Always rendered with visible "صورة توضيحية / Illustrative image" label.
// NEVER used in portfolio (/projects), clients (/clients), Product JSON-LD, Open Graph, or sitemap.
const AI_FILES_BY_CATEGORY: Record<string, string[]> = {
  medical: ["medical-1.jpg", "medical-2.jpg", "medical-3.jpg"],
  doctors: ["doctors-1.jpg", "doctors-2.jpg", "doctors-3.jpg"],
  nursing: ["nursing-1.jpg", "ai-nurse.jpg", "nursing-3.jpg", "nursing-4.jpg"],
  cafe: ["cafe-1.jpg", "cafe-3.jpg"],
  school: ["school-1.jpg", "school-2.jpg", "school-3.jpg"],
  pants: ["pants-1.jpg", "pants-2.jpg"],
  "bib-apron": ["bib-apron-1.jpg"],
  "waist-apron": ["waist-apron-1.jpg", "waist-apron-2.jpg", "waist-apron-3.jpg"],
  custom: ["custom-1.jpg"],
  accessories: ["accessories-1.jpg"],
  security: ["ai-security-jacket.jpg"],
  chef: ["ai-chef.jpg"],
  coveralls: ["ai-coverall.jpg"],
  restaurant: ["ai-waiter.jpg"]
};

// Primary owner per studio group for /all-products so each studio photo appears once on that page.
const PRIMARY_STUDIO_BY_CATEGORY: Record<string, string[]> = {
  jackets: STUDIO_FILES_BY_CATEGORY.jackets,
  coveralls: STUDIO_FILES_BY_CATEGORY.coveralls,
  "hi-vis": STUDIO_FILES_BY_CATEGORY["hi-vis"],
  chef: STUDIO_FILES_BY_CATEGORY.chef,
  shirts: STUDIO_FILES_BY_CATEGORY.shirts,
  polo: STUDIO_FILES_BY_CATEGORY.polo,
  corporate: ["sweaters-1.jpg", "sweaters-2.jpg", "sweaters-3.jpg"],
  construction: ["vests-1.jpg", "vests-d1.jpg"],
  cleaning: STUDIO_FILES_BY_CATEGORY.cleaning
};

// Exact garment-type matches for individual /product/[slug] pages (trusted studio photos only).
const STUDIO_FILES_BY_PRODUCT: Record<string, string[]> = {
  "polo-tshirt": ["polos-tees-1.jpg", "polos-tees-2.jpg", "polos-tees-3.jpg", "polos-tees-d1.jpg"],
  "chef-jacket": ["chef-1.jpg", "chef-2.jpg", "chef-3.jpg", "chef-4.jpg", "chef-5.jpg"],
  "utility-vest": ["vests-1.jpg", "vests-d1.jpg"],
  "work-suit": ["sets-1.jpg", "sets-2.jpg", "sets-3.jpg"],
  "gabardine-security-jacket": ["jackets-1.jpg", "jackets-4.jpg", "jackets-5.jpg"],
  "waterproof-jacket": ["jackets-8.jpg", "jackets-9.jpg", "jackets-10.jpg", "jackets-11.jpg"]
};

// Exact garment-type AI illustrative photos for products whose section has no trusted photo.
// NEVER used in Product JSON-LD.
const AI_FILES_BY_PRODUCT: Record<string, string[]> = {
  "baggy-cargo-pants": ["pants-1.jpg"],
  "classic-security-trousers": ["pants-2.jpg"],
  "bib-apron": ["bib-apron-1.jpg"],
  "twill-bib-apron": ["bib-apron-1.jpg"],
  "waist-apron": ["waist-apron-1.jpg", "waist-apron-2.jpg", "waist-apron-3.jpg"],
  cap: ["accessories-1.jpg"],
  "security-belt": ["accessories-1.jpg"]
};

function readPublicDir(subdir: string): Set<string> {
  const dir = path.join(process.cwd(), "public", subdir);
  try {
    return new Set(fs.readdirSync(dir));
  } catch {
    return new Set();
  }
}

function resolveStudioList(files: string[] | undefined): string[] {
  if (!files || files.length === 0) return [];
  const enhanced = readPublicDir("studio-enhanced");
  const original = readPublicDir("studio");
  const out: string[] = [];
  for (const f of files) {
    if (enhanced.has(f)) out.push(`/studio-enhanced/${f}`);
    else if (original.has(f)) out.push(`/studio/${f}`);
  }
  return out;
}

function resolveAiList(files: string[] | undefined): string[] {
  if (!files || files.length === 0) return [];
  const available = readPublicDir("ai");
  return files.filter((f) => available.has(f)).map((f) => `/ai/${f}`);
}

// Trusted First Class studio photos ONLY (safe for Product JSON-LD, Open Graph, and sitemap).
export function listTrustedCategoryPhotos(slug: string): string[] {
  return resolveStudioList(STUDIO_FILES_BY_CATEGORY[slug]);
}

export function firstTrustedCategoryPhoto(slug: string): string | undefined {
  return listTrustedCategoryPhotos(slug)[0];
}

// Display photos for section galleries & cards (trusted studio photos + labeled illustrative AI photos).
export function listCategoryPhotos(slug: string): string[] {
  const trusted = listTrustedCategoryPhotos(slug);
  const ai = resolveAiList(AI_FILES_BY_CATEGORY[slug]);
  return [...trusted, ...ai];
}

export function firstCategoryPhoto(slug: string): string | undefined {
  return listCategoryPhotos(slug)[0];
}

// Trusted First Class studio photos ONLY for individual products (safe for Product JSON-LD, Open Graph, and sitemap).
export function listTrustedProductPhotos(productSlug: string): string[] {
  return resolveStudioList(STUDIO_FILES_BY_PRODUCT[productSlug]);
}

export function firstTrustedProductPhoto(productSlug: string): string | undefined {
  return listTrustedProductPhotos(productSlug)[0];
}

// Display photos for individual /product/[slug] pages.
export function listProductPhotos(productSlug: string): string[] {
  const trusted = listTrustedProductPhotos(productSlug);
  if (trusted.length > 0) return trusted;
  return resolveAiList(AI_FILES_BY_PRODUCT[productSlug]);
}

export function firstProductPhoto(productSlug: string): string | undefined {
  return listProductPhotos(productSlug)[0];
}

export function categoryPreviewPhotos(limit = 4): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const c of categories) {
    map[c.slug] = listCategoryPhotos(c.slug).slice(0, limit);
  }
  return map;
}

export function listAllProductsByCategory(): { category: Category; photos: string[] }[] {
  return categories
    .map((c) => {
      const studio = resolveStudioList(PRIMARY_STUDIO_BY_CATEGORY[c.slug]);
      const ai = resolveAiList(AI_FILES_BY_CATEGORY[c.slug]);
      return { category: c, photos: [...studio, ...ai] };
    })
    .filter((d) => d.photos.length > 0);
}
