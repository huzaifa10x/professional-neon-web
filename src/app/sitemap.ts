import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Add each page here as it is migrated to this site. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 }];
}
