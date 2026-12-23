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
  WhyChoose,
} from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { faqPlainText, faqs } from "@/content/home";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { LANGUAGE } from "@/lib/schema";
import ServicesSection from "@/components/home/ServicesSection";

const title = "Signage Company in Sharjah & Dubai | Professional Neon";
const description =
  "Leading signage company in Dubai & Sharjah. Professional Neon offers custom LED displays, business signs & advertising solutions across UAE.";
const ogImage = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Professional Neon Advertising" };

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

/** Homepage structured data: WebPage and FAQ. Organization, LocalBusiness and WebSite come from the layout; the breadcrumb from <BreadcrumbSchema>. */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      inLanguage: LANGUAGE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${SITE_URL}/#breadcrumblist` },
      image: { "@type": "ImageObject", url: `${SITE_URL}${ogImage.url}`, "@id": `${SITE_URL}/#mainImage`, width: 1200, height: 630 },
      primaryImageOfPage: { "@id": `${SITE_URL}/#mainImage` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.map(faqPlainText).join("\n\n"),
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph} />
      <BreadcrumbSchema path="/" />
      <HeroSlider />
      <ServicesSection />
      <OurServices />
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
