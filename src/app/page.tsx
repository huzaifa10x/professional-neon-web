import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  AboutSection,
  FaqSection,
  ProjectsSection,
  ReviewsSection,
  ServiceCards,
  SignageSolutions,
  WhyChoose,
} from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/home";
import { contact, SITE_NAME, SITE_URL, socials } from "@/lib/site";

const title = "Signage Companies in Sharjah | Signage Suppliers in Dubai";
const description =
  "Leading signage company in Dubai & Sharjah. Professional Neon offers custom LED displays, business signs & advertising solutions across UAE.";
const ogImage = { url: "/images/og-image.jpg", width: 1920, height: 800, alt: "Professional Neon Advertising" };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

const organizationDescription =
  "Advertising is about communication to persuade and to draw the attention of your targeted customers/clients to the products and services offered by your company. Through advertising , the company creates awareness and information necessary for the people to decide whether they will buy or avail of the products and services they needed. Different kinds of advertising tools have been used all over the world. It is very important to choose the best tools that suite to your company in order to reach your intended customers/clients.";

/** Structured data carried over from the live homepage (Organization, WebSite, WebPage, Breadcrumb, FAQ). */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumblist`,
      itemListElement: [{ "@type": "ListItem", "@id": `${SITE_URL}/#listItem`, position: 1, name: "Home" }],
    },
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      description: organizationDescription,
      url: `${SITE_URL}/`,
      email: "info@professionalneon.ae",
      telephone: "+97165442282",
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 1, maxValue: 15 },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
        "@id": `${SITE_URL}/#organizationLogo`,
      },
      image: { "@id": `${SITE_URL}/#organizationLogo` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Emirates Industrial City - Alsajaa Industrial",
        addressLocality: "Sharjah",
        addressCountry: "AE",
      },
      hasMap: contact.mapsUrl,
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      inLanguage: "en-AU",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}/#breadcrumblist` },
      image: { "@type": "ImageObject", url: `${SITE_URL}${ogImage.url}`, "@id": `${SITE_URL}/#mainImage`, width: 1920, height: 800 },
      primaryImageOfPage: { "@id": `${SITE_URL}/#mainImage` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.map((p) => p.replace("{exhibition stands}", "exhibition stands")).join("\n\n"),
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph} />
      <HeroSlider />
      <AboutSection />
      <SignageSolutions />
      <WhyChoose />
      <ServiceCards />
      <FaqSection />
      <ProjectsSection />
      <ReviewsSection />
    </>
  );
}
