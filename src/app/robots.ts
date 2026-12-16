import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Same on staging: *.vercel.app is kept out of the index by its X-Robots-Tag noindex header (next.config.ts), not by robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
