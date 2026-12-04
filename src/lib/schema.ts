import { contact, SITE_NAME, SITE_URL, socials } from "@/lib/site";

export const organizationDescription =
  "Advertising is about communication to persuade and to draw the attention of your targeted customers/clients to the products and services offered by your company. Through advertising , the company creates awareness and information necessary for the people to decide whether they will buy or avail of the products and services they needed. Different kinds of advertising tools have been used all over the world. It is very important to choose the best tools that suite to your company in order to reach your intended customers/clients.";

/** The business itself, as described in the live site's structured data. */
export const organizationNode = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  description: organizationDescription,
  url: `${SITE_URL}/`,
  email: "info@professionalneon.ae",
  telephone: "+97165442282",
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 1, maxValue: 15 },
  logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png`, "@id": `${SITE_URL}/#organizationLogo` },
  image: { "@id": `${SITE_URL}/#organizationLogo` },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Emirates Industrial City - Alsajaa Industrial",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  hasMap: contact.mapsUrl,
  sameAs: socials.map((s) => s.href),
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en-AU",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export type Crumb = { name: string; path: string };

/** Structured data for an inner page: breadcrumb, web page, organisation and website. */
export function pageGraph({
  path,
  title,
  description,
  crumbs,
  type = "WebPage",
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  type?: string;
  extra?: object[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumblist`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      },
      organizationNode,
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-AU",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumblist` },
      },
      websiteNode,
      ...extra,
    ],
  };
}
