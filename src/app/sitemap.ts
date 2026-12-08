import type { MetadataRoute } from "next";
import { landingPages } from "@/content/landing";
import { portfolioPages } from "@/content/portfolio";
import { SITE_URL } from "@/lib/site";

/** Every indexable page. /signage-company-in-dubai/ is left out: its canonical is the homepage. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about-us/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact-us/`, changeFrequency: "yearly", priority: 0.8 },
    ...landingPages.map((p) => ({ url: `${SITE_URL}${p.path}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE_URL}/products/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/our-clients/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/portfolios/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/portfolios/video/`, changeFrequency: "yearly", priority: 0.5 },
    ...portfolioPages.map((p) => ({
      url: `${SITE_URL}/portfolio/${p.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
