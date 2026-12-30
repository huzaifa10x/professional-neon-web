import type { NextConfig } from "next";
import wpAttachmentPages from "./src/content/wp-attachment-pages.json";

/** Requests to the Vercel preview/staging domains (anything but the real domain). */
const STAGING_HOST = [{ type: "host" as const, value: "(?<host>.+)\\.vercel\\.app" }];

/** WordPress section paths whose media attachment pages (/section/<file>/) fold back into the section. */
const ATTACHMENT_PARENTS = ["homepage", "our-clients", "signage", "products", "about-us"];


const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Match the existing WordPress URLs (e.g. /about-us/) so indexed links keep working.
  trailingSlash: true,
  poweredByHeader: false,
  experimental: { turbopackPluginRuntimeStrategy: 'workerThreads' },
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85, 90],
    deviceSizes: [640, 750, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Copied WordPress uploads keep their old names, so they can be cached for a long time too.
        source: "/wp-content/uploads/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      {
        // Keep staging copies out of search results; only professionalneon.ae is indexed. Staging's
        // robots.txt still allows crawling, so Google sees this header and its testing tools
        // (Rich Results Test, URL Inspection) can fetch staging pages.
        source: "/:path*",
        has: STAGING_HOST,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  /** 301s from the old WordPress URLs that have no page of their own here. */
  async redirects() {
    const moved = (source: string, destination: string) => ({ source, destination, statusCode: 301 as const });
    return [
      moved("/signage-company-in-dubai/", "/"),
      moved("/contact/", "/contact-us/"),
      moved("/homepage/", "/"),
      moved("/hoomep-2/", "/"),
      moved("/portfolio/", "/portfolios/"),
      moved("/feed/", "/"),
      moved("/comments/feed/", "/"),
      // WordPress (All in One SEO) sitemaps
      moved("/sitemap_index.xml", "/sitemap.xml"),
      moved("/wp-sitemap.xml", "/sitemap.xml"),
      moved("/page-sitemap.xml", "/sitemap.xml"),
      moved("/attachment-sitemap.xml", "/sitemap.xml"),
      moved("/sitemap.rss", "/sitemap.xml"),
      // Old, much larger profile PDFs: the current versions replace them.
      moved("/wp-content/uploads/2022/11/Events-Profile.pdf", "/wp-content/uploads/2022/11/EVENT-Profile-updated.pdf"),
      moved("/wp-content/uploads/2022/11/Fence-Profile.pdf", "/wp-content/uploads/2022/11/FENCE-Profile-updated.pdf"),
      moved("/wp-content/uploads/2022/11/Signage-Profile-Signage-Profile.pdf", "/wp-content/uploads/2022/11/Signage-Profile-updated.pdf"),
      // Portfolio slugs whose WordPress spelling was wrong (and their attachment pages), in one hop.
      moved("/portfolio/fenching-hoardings/:attachment*", "/portfolio/fencing-hoardings/"),
      moved("/portfolio/exhibtion-stands-dubai/:attachment*", "/portfolio/exhibition-stands-dubai/"),
      // Media attachment pages: /portfolio/<gallery>/<file>/ -> the gallery, /<section>/<file>/ -> the section
      moved("/portfolio/:slug/:attachment/", "/portfolio/:slug/"),
      ...ATTACHMENT_PARENTS.map((p) => moved(`/${p}/:attachment/`, p === "homepage" ? "/" : `/${p}/`)),
      // ...and those with no parent page
      ...wpAttachmentPages.map((path) => moved(path, "/")),
    ];
  },
};

export default nextConfig;
