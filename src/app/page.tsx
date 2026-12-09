import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  AboutSection,
  FaqSection,
  OurServices,
  ProjectsSection,
  ReviewsSection,
  ServiceCards,
  SignageSolutions,
  Strip,
  WhyChoose,
} from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/home";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { organizationNode, websiteNode } from "@/lib/schema";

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

/** Structured data carried over from the live homepage (Organization, WebSite, WebPage, Breadcrumb, FAQ). */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumblist`,
      itemListElement: [{ "@type": "ListItem", "@id": `${SITE_URL}/#listItem`, position: 1, name: "Home" }],
    },
    organizationNode,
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
    websiteNode,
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
      <Strip className="h-2" />
      <HeroSlider />
      <Strip className="h-2" />
      <OurServices />
      <AboutSection />
      <SignageSolutions />
      <Strip />
      <WhyChoose />
      <Strip />
      <ServiceCards />
      <Strip />
      <FaqSection />
      <ProjectsSection />
      <ReviewsSection />
      <Strip />
    </>
  );
}
