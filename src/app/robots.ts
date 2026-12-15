import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Staging hosts (*.vercel.app) get public/staging-robots.txt instead: see the rewrites in next.config.ts. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
