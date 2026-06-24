// app/robots.ts
// ─────────────────────────────────────────────────────────────────────────────
// Next.js App Router convention: a file at app/robots.ts is automatically
// served at /robots.txt — no separate static file needed. This tells
// search engine crawlers they're welcome to index the whole site and
// points them at the sitemap below.
// ─────────────────────────────────────────────────────────────────────────────
import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}