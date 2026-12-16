import { JsonLd } from "@/components/JsonLd";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { SITE_URL } from "@/lib/site";

/**
 * BreadcrumbList JSON-LD for a page, generated from its path (see breadcrumbTrail).
 * `title` is the page's own name, used for the last item. One per page; the page's
 * WebPage node points at it by @id.
 */
export function BreadcrumbSchema({ path, title }: { path: string; title?: string }) {
  const crumbs = breadcrumbTrail(path, title);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}${path}#breadcrumblist`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      }}
    />
  );
}
