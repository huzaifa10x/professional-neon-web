import type { MetadataRoute } from "next";
import routes from "../../sitemap.routes.mjs";
import { landingPages } from "@/content/landing";
import { portfolioPages } from "@/content/portfolio";
import { SITE_URL } from "@/lib/site";

/**
 * The one sitemap the site serves (/sitemap.xml). Each page's lastmod comes from
 * sitemap.routes.mjs, which `dynamic-sitemap scan` refreshes before every build and
 * moves only when a page's content changes. The scan can't see dynamic routes, so the
 * portfolio pages share the lastmod of /portfolios/, which lists them.
 */
const lastmod = new Map<string, string>(routes.routes.map((r: { path: string; lastmod: string }) => [r.path, r.lastmod]));
const modified = (path: string) => {
  const value = lastmod.get(path);
  return value ? new Date(value) : undefined;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number, lastFrom = path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: modified(lastFrom),
    changeFrequency,
    priority,
  });
  return [
    page("/", "weekly", 1),
    page("/about-us/", "monthly", 0.8),
    page("/contact-us/", "yearly", 0.8),
    ...landingPages.map((p) => page(p.path, "monthly", 0.9)),
    page("/products/", "monthly", 0.7),
    page("/our-clients/", "monthly", 0.6),
    page("/portfolios/", "monthly", 0.7),
    page("/portfolios/video/", "yearly", 0.5),
    ...portfolioPages.map((p) => page(`/portfolio/${p.slug}/`, "monthly", 0.7, "/portfolios/")),
  ];
}
