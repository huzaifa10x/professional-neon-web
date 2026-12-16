import { contact, SITE_NAME, SITE_URL } from "@/lib/site";

export const organizationDescription =
  "Professional Neon is a signage, hoarding and event production company in Sharjah, UAE. Since 2006 we have designed, manufactured and installed signs, construction fencing, exhibition stands and event backdrops across Dubai, Sharjah and Abu Dhabi.";

/** The page language, shared by <html lang> and the schema's inLanguage. */
export const LANGUAGE = "en-AE";

/** Social profiles for sameAs. */
const sameAs = [
  "https://www.facebook.com/professionalneon",
  "https://www.instagram.com/proneon.adv/",
  "https://ae.linkedin.com/company/professional-neon-advertising/",
  "https://www.youtube.com/@ProfessionalNeonAdvertising",
];

const logo = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#organizationLogo`,
  url: `${SITE_URL}/images/logo.png`,
};

const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "Sharjah" },
  { "@type": "City", name: "Abu Dhabi" },
  { "@type": "Country", name: "United Arab Emirates" },
];

/** The company, as specified by the SEO team. */
export const organizationNode = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Professional Neon Advertising",
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  description: organizationDescription,
  email: contact.email,
  telephone: "+97165442282",
  logo,
  image: { "@id": logo["@id"] },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+97165442282",
    contactType: "customer service",
    areaServed: "AE",
    availableLanguage: "en",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Sajaa - Emirates Industrial City",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  sameAs,
};

/** The premises in Sharjah, as specified by the SEO team. */
export const localBusinessNode = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: SITE_NAME,
  image: logo.url,
  url: `${SITE_URL}/`,
  description: organizationDescription,
  email: contact.email,
  telephone: "+97165442282",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Sajaa - Emirates Industrial City",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.35791093539503, longitude: 55.617903709118806 },
  hasMap: contact.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  areaServed,
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
  sameAs,
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: LANGUAGE,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** A Service node for a landing page, provided by the local business. */
export function serviceNode({ path, name, description }: { path: string; name: string; description: string }) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType: name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#localbusiness` },
    areaServed,
  };
}

/** Site-wide structured data, rendered once in the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [organizationNode, localBusinessNode, websiteNode],
};

/**
 * Structured data for one page: its WebPage node plus any extras (Service, FAQ, ...).
 * The organisation, business and website come from the layout (siteGraph), and the
 * breadcrumb from <BreadcrumbSchema>, which this node points at by @id.
 */
export function pageGraph({
  path,
  title,
  description,
  type = "WebPage",
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  type?: string;
  extra?: object[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: LANGUAGE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumblist` },
      },
      ...extra,
    ],
  };
}
