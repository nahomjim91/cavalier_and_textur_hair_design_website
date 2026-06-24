// components/StructuredData.tsx
// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD structured data using schema.org's HairSalon type (a subtype of
// LocalBusiness). This is the single biggest lever for LOCAL SEO — it's
// what lets Google show your hours, address, rating, and phone number
// directly in search results and the local map pack, rather than just a
// blue link. It doesn't help GLOBAL/organic ranking much on its own, but
// it's essential for "barbershop near me"-style local search, which is
// almost certainly where most of your real traffic will come from.
//
// This renders as a <script type="application/ld+json"> tag — invisible
// on the page, read only by search engine crawlers.
// ─────────────────────────────────────────────────────────────────────────────

import {
  BUSINESS_NAME,
  BUSINESS_DESCRIPTION,
  SITE_URL,
  SALON_ADDRESS,
  SALON_GEO,
  PHONE_NUMBER_TEL,
  LOGO_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  getSchemaOpeningHours,
} from "@/lib/business";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: BUSINESS_NAME,
    description: BUSINESS_DESCRIPTION,
    url: SITE_URL,
    telephone: PHONE_NUMBER_TEL,
    image: LOGO_URL,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SALON_ADDRESS.streetAddress,
      addressLocality: SALON_ADDRESS.addressLocality,
      addressRegion: SALON_ADDRESS.addressRegion,
      postalCode: SALON_ADDRESS.postalCode,
      addressCountry: SALON_ADDRESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SALON_GEO.lat,
      longitude: SALON_GEO.lng,
    },
    openingHoursSpecification: getSchemaOpeningHours(),
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}