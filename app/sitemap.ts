// app/sitemap.ts
// ─────────────────────────────────────────────────────────────────────────────
// Next.js App Router convention: a file at app/sitemap.ts is automatically
// served at /sitemap.xml. Since this is currently a single-page site, the
// sitemap has one entry — but it's set up so that if you ever add real
// subpages (e.g. /services, /gallery as standalone routes instead of
// in-page anchors), you just add another object to this array.
// ─────────────────────────────────────────────────────────────────────────────
import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}