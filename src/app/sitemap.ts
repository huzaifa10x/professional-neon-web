import type { MetadataRoute } from "next";
import { portfolioPages } from "@/content/portfolio";
import { SITE_URL } from "@/lib/site";

/** Add each page here as it is migrated to this site. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about-us/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact-us/`, changeFrequency: "yearly", priority: 0.8 },
    ...portfolioPages.map((p) => ({
      url: `${SITE_URL}/portfolio/${p.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
