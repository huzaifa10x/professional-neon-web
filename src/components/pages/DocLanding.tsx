import Image from "next/image";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/home/Interactive";
import { ArticleSections } from "@/components/pages/ArticleSections";
import { PageBanner } from "@/components/pages/PageBanner";
import { PortfolioGallery } from "@/components/pages/PortfolioGallery";
import { plainText } from "@/components/pages/RichText";
import type { LandingPage } from "@/content/landing";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph, serviceNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

const body = "text-[15px] leading-[1.75] text-muted md:text-[16px]";

const factIcons = {
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-2.5-.5-1.5 7 4-2 4 2-1.5-7",
  factory: "M2 21V10l6 3.5V10l6 3.5V5h3l1 6h4v10H2ZM6 17h2M11 17h2M16 17h2",
  pin: "M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5ZM12 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z",
  fence: "M4 21V7l2-2.5L8 7v14M10 21V7l2-2.5L14 7v14M16 21V7l2-2.5L20 7v14M2 11h20M2 17h20",
  sign: "M3 4h18v10H3zM7 9h10M8 14v6M16 14v6",
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
    </svg>
  );
}

const serviceCols: Record<number, string> = { 5: "lg:grid-cols-5", 6: "lg:grid-cols-3", 10: "lg:grid-cols-5" };
// 11 cards fall back to four columns (4 + 4 + 3).

/**
 * A service page that follows its client document from the banner down: about block, service
 * photo cards, project carousel, the document's copy as designed sections, and its FAQ if it has one.
 * No shared template copy is shown, so the wording stays the document's.
 */
export function DocLanding({
  page,
  services,
  servicesHeading,
  masonryCards = false,
  serviceName,
  faqHeading = "",
  portraitIntro = false,
  hideFaqs = false,
}: {
  page: LandingPage;
  /** Service cards: the document's service names, each with its photo. */
  services: { title: string; image: string; note?: string }[];
  /** Centred heading block above the service cards. */
  servicesHeading?: { label: string; title: string; text: string };
  /** Balance the article's service cards so a short card is not stretched beside a much longer one. */
  masonryCards?: boolean;
  /** Name for the Service schema. */
  serviceName: string;
  /** Heading of the FAQ block, as the document gives it. */
  faqHeading?: string;
  /** The about photo is a portrait (taller than wide). */
  portraitIntro?: boolean;
  /** Leave the page's stored FAQs off the page (they are not in its document). */
  hideFaqs?: boolean;
}) {
  const intro = page.intro!;
  const faqs = hideFaqs ? [] : (page.faqs ?? []);
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: page.path,
          title: page.title,
          description: page.description,
          extra: [
            serviceNode({ path: page.path, name: serviceName, description: page.description }),
            ...(faqs.length
              ? [
                  {
                    "@type": "FAQPage",
                    "@id": `${SITE_URL}${page.path}#faq`,
                    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                  },
                ]
              : []),
          ],
        })}
      />
      <BreadcrumbSchema path={page.path} title={page.crumb} />
      <PageBanner image={page.bannerImage} title={page.banner} titleAs={page.bannerAs} crumbs={breadcrumbTrail(page.path, page.crumb)} plain />

      {/* About block */}
      <section className="relative isolate overflow-hidden">
        <span aria-hidden="true" className="absolute left-[-180px] top-10 -z-10 hidden size-[360px] rounded-full bg-[#fef6da] lg:block" />
        <div className="container-site grid items-center gap-12 pb-8 pt-16 md:pb-10 md:pt-24 lg:grid-cols-[1fr_572px] lg:gap-16">
          <div>
            <p className="eyebrow text-ink-2">
              About <span className="text-gold-ink">PROFESSIONAL NEON</span>
            </p>
            <h2 className="mt-3 max-w-[540px] font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.01em] text-ink-2 md:text-[36px]">
              {page.introHeading}
            </h2>
            <p className={`mt-5 max-w-[540px] ${body}`}>{intro.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex h-[50px] items-center gap-2 rounded-lg bg-brand px-6 font-heading text-[15px] font-bold text-ink transition hover:brightness-95"
              >
                Get a Free Quote <Arrow />
              </Link>
              <Link
                href={intro.second.href}
                className="inline-flex h-[50px] items-center gap-2 rounded-lg bg-ink px-6 font-heading text-[15px] font-bold text-brand transition hover:bg-navy"
              >
                {intro.second.label}
              </Link>
            </div>
          </div>
          <figure className={portraitIntro ? "mx-auto w-full max-w-[440px]" : undefined}>
            <div className={`relative overflow-hidden rounded-[18px] shadow-[0_18px_40px_-14px_rgba(13,23,29,0.35)] ${portraitIntro ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
              <Image
                src={intro.image.src}
                alt={intro.image.alt}
                fill
                sizes="(min-width: 1024px) 572px, 92vw"
                quality={85}
                className="object-cover"
                style={intro.image.position ? { objectPosition: intro.image.position } : undefined}
              />
            </div>
            {intro.image.caption && <figcaption className="mt-3 text-[14px] text-muted">{intro.image.caption}</figcaption>}
          </figure>
        </div>
        <div className="container-site pb-10 md:pb-14">
          <ul className="grid gap-5 border-t border-line pt-6 text-center sm:grid-cols-3 md:pt-8">
            {intro.facts.map((f) => (
              <li key={f.title}>
                <svg viewBox="0 0 24 24" className="mx-auto size-8 text-brand-dark" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={factIcons[f.icon]} />
                </svg>
                <p className="mt-3 font-heading text-[18px] font-bold text-ink-2 md:text-[20px]">{f.title}</p>
                <p className="mt-1 text-[14px] text-muted md:text-[15px]">{f.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services: photo cards, then the project carousel */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-site">
          {servicesHeading && (
            <div className="mx-auto mb-10 max-w-[860px] text-center md:mb-12">
              <p className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-gold-ink md:text-[14px]">{servicesHeading.label}</p>
              <h2 className="mt-3 font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-ink-2 md:text-[38px]">{servicesHeading.title}</h2>
              <p className={`mt-3 ${body}`}>{servicesHeading.text}</p>
            </div>
          )}
          <ul className={`grid grid-cols-2 gap-3 md:gap-5 ${serviceCols[services.length] ?? "lg:grid-cols-4"}`}>
            {services.map((s) => (
              <li key={s.title} className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_-10px_rgba(13,23,29,0.25)] max-lg:last:odd:col-span-2">
                <span className="relative block aspect-[16/10] overflow-hidden max-lg:[li:last-child:nth-child(odd)_&]:aspect-[16/6]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 285px, 46vw" quality={75} className="object-cover" />
                </span>
                {s.note ? (
                  <div className="px-3.5 py-3.5 md:px-4 md:py-4">
                    <p className="font-heading text-[14px] font-bold leading-snug text-ink-2 md:text-[16px]">{s.title}</p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-snug text-muted md:text-[13.5px]">
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-3 shrink-0 text-brand-dark" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.8 8.4 6.3 12l7-7.6" />
                      </svg>
                      {s.note}
                    </p>
                  </div>
                ) : (
                  <p className="flex items-start gap-2 px-3.5 py-3.5 font-heading text-[14px] font-bold leading-snug text-ink-2 md:gap-2.5 md:px-5 md:py-4 md:text-[16px]">
                    <svg viewBox="0 0 16 16" className="mt-[3px] size-3.5 shrink-0 text-brand-dark md:size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.8 8.4 6.3 12l7-7.6" />
                    </svg>
                    {s.title}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-12 max-w-[1180px] md:mt-16">
            <PortfolioGallery images={page.gallery} />
          </div>
        </div>
      </section>

      <ArticleSections
        article={page.article}
        masonryCards={masonryCards}
        listImage={{
          src: "/wp-content/uploads/2025/10/17-01-Large-1024x501.jpg",
          alt: "Retail kiosks, exhibition stands and event display projects by Professional Neon",
          width: 1024,
          height: 501,
        }}
      />

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container-site max-w-[1000px]">
            <div className="rounded-2xl bg-ink p-6 text-white md:p-10">
              <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.01em] md:text-[32px]">{faqHeading}</h2>
              <div className="mt-5">
                <FaqAccordion
                  questionAs="h3"
                  items={faqs.map((f, i) => ({ question: `${i + 1}. ${f.q}`, answer: <p>{plainText(f.a)}</p> }))}
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
