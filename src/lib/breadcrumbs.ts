import { landingPages } from "@/content/landing";

export type Crumb = { name: string; path: string };

/** Names for paths whose label isn't just the slug title-cased. */
const NAMES: Record<string, string> = {
  "/about-us/": "About Us",
  "/contact-us/": "Contact Us",
  "/our-clients/": "Our Clients",
  "/products/": "Products",
  "/portfolios/": "Portfolios",
  "/portfolios/video/": "Video",
  ...Object.fromEntries(landingPages.map((p) => [p.path, p.crumb])),
};

/**
 * URL segments that aren't pages of their own: /portfolio/ redirects to /portfolios/, so a
 * crumb for it must point at the listing (a breadcrumb item must not be a redirect).
 */
const SECTIONS: Record<string, Crumb> = {
  portfolio: { name: "Portfolios", path: "/portfolios/" },
};

const titleCase = (segment: string) =>
  segment
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

/**
 * The breadcrumb trail for a path, built from its segments:
 * "/" -> Home; "/portfolio/acrylic-sign/" -> Home > Portfolios > <title>.
 * `title` names the last crumb (the page's own name); other crumbs use NAMES / SECTIONS,
 * or the segment title-cased.
 */
export function breadcrumbTrail(path: string, title?: string): Crumb[] {
  const segments = path.split("/").filter(Boolean);
  const trail: Crumb[] = [{ name: "Home", path: "/" }];
  segments.forEach((segment, i) => {
    const here = `/${segments.slice(0, i + 1).join("/")}/`;
    const last = i === segments.length - 1;
    if (last) trail.push({ name: title || NAMES[here] || titleCase(segment), path: here });
    else trail.push(SECTIONS[segment] ?? { name: NAMES[here] || titleCase(segment), path: here });
  });
  return trail;
}
