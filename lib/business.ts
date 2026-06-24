// lib/business.ts
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for all business info used in SEO: page metadata,
// JSON-LD structured data, the footer, and the Location section.
//
// WHY THIS FILE EXISTS: before this, Location.tsx had its own hardcoded
// address/phone/hours, and the footer had a second, separately-hardcoded
// copy of the hours. Search engines (and Google's Local Business
// validators) penalize inconsistent NAP (Name/Address/Phone) data across
// a site and between a site and its Google Business listing — so having
// two places that could silently drift out of sync was a real SEO risk,
// not just a code-cleanliness one. Now there's exactly one place to edit.
//
// ── PLACEHOLDERS YOU STILL NEED TO REPLACE ──────────────────────────────
//   SITE_URL        — swap once you have a real domain
//   FACEBOOK_URL     — swap once you have the real page link
//   PHONE_NUMBER     — currently a placeholder, confirm the real number
//   EMAIL            — currently a placeholder, confirm the real address
// ─────────────────────────────────────────────────────────────────────────────

export const BUSINESS_NAME = "Cavalier and Textur Hair Design";

// PLACEHOLDER — replace with your real domain once you have one. Used in
// canonical URLs, Open Graph tags, sitemap.xml, and JSON-LD. Keeping this
// as a single constant means swapping domains later is a one-line change.
export const SITE_URL = "https://www.cavalierandtextur.ca";

export const SALON_ADDRESS = {
  streetAddress: "257 Kennedy St",
  addressLocality: "Winnipeg",
  addressRegion: "MB",
  postalCode: "R3C 1T2",
  addressCountry: "CA",
};

export const SALON_ADDRESS_DISPLAY = `${SALON_ADDRESS.streetAddress}, ${SALON_ADDRESS.addressLocality}, ${SALON_ADDRESS.addressRegion} ${SALON_ADDRESS.postalCode}`;

// Approximate coordinates for 257 Kennedy St, Winnipeg — fine for map
// display and schema, but if you need pixel-precise positioning, look the
// address up directly in Google Maps and update these.
export const SALON_GEO = { lat: 49.8879, lng: -97.1466 };

// PLACEHOLDER — confirm the real number.
export const PHONE_NUMBER = "(204) 956-0147";
export const PHONE_NUMBER_TEL = `+1${PHONE_NUMBER.replace(/[^0-9]/g, "")}`;

// PLACEHOLDER — confirm the real email.
export const EMAIL = "info@cavalierdesign.ca";

export const INSTAGRAM_URL = "https://www.instagram.com/cavalier204";

// PLACEHOLDER — replace once you have the real Facebook page link.
export const FACEBOOK_URL = "https://www.facebook.com/REPLACE-ME";

export const SOCIAL_LINKS = [
  { label: "Instagram", url: INSTAGRAM_URL },
  { label: "Facebook", url: FACEBOOK_URL },
];

// Weekly hours — used by Location.tsx's live open/closed pill, the
// footer's printed hours, and the JSON-LD openingHoursSpecification.
// Edit this once and all three stay in sync.
export const HOURS: { day: string; open: number | null; close: number | null }[] = [
  { day: "Mon-Wed", open: 10, close: 20 },
  { day: "Thu", open: 9, close: 21 },
  { day: "Fri-Sat", open: 9, close: 22 },
  { day: "Sun", open: 10, close: 20 },
];



function toSchemaTime(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function getSchemaOpeningHours() {
  return HOURS.filter((h) => h.open !== null && h.close !== null).map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day,
    opens: toSchemaTime(h.open as number),
    closes: toSchemaTime(h.close as number),
  }));
}

// Correct, verified AM/PM formatter for displaying hours to humans (as
// opposed to toSchemaTime above, which produces schema.org's "HH:MM"
// format for crawlers). Shared by Footer and Location so there's exactly
// one implementation — a second, ad-hoc version of this in the footer
// previously hardcoded "AM" for opening and "PM" for closing, which only
// looked correct because every current open time is before noon and every
// close time is after; it would have silently produced wrong labels the
// moment hours ever changed to something like a Sunday 11am–3pm slot.
export function formatHour(h: number): string {
  const period = h >= 12 ? "PM" : "AM";
  const display = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${display}:00 ${period}`;
}

export function formatHourShort(h: number): string {
  const period = h >= 12 ? "PM" : "AM";
  const display = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${display}${period}`;
}

export const LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/cavalier-logo-mark-Pe9u6oyKXyZ3knQELqUod4.webp";

// PLACEHOLDER — you said you'd provide a real logo/hero image for social
// share previews (Open Graph / Twitter cards). Swap this for that image's
// final hosted URL once it's ready. Recommended size: 1200×630px.
export const OG_IMAGE_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/hero-salon-interior-eibSJgC24HxWHPi85VkrCr.webp";

export const BUSINESS_DESCRIPTION =
  "Premium barbering and hair salon in downtown Winnipeg. Men's and women's haircuts, beard grooming, hot towel shaves, hair coloring, and styling — book online in under a minute.";