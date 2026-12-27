import type { MetadataRoute } from "next";
import { BRAND, FACTS_CHECKED_ON } from "@/config/brand";
import { LESSONS } from "@/content/lessons";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/learn", ...LESSONS.map((l) => `/learn/${l.slug}`), "/map", "/sources", "/faq", "/token"].map((p) => ({ url: `${BRAND.url}${p}`, lastModified: FACTS_CHECKED_ON }));
}
