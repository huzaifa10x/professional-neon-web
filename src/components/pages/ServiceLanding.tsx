import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConsultationCard } from "@/components/home/Sections";
import { FaqAccordion, VideoFacade } from "@/components/home/Interactive";
import { ArticleSections } from "@/components/pages/ArticleSections";
import { PageBanner } from "@/components/pages/PageBanner";
import { PortfolioGallery } from "@/components/pages/PortfolioGallery";
import { plainText, RichText } from "@/components/pages/RichText";
import { about } from "@/content/home";
import { type HeadingTag, type LandingPage, specialties, whyPoints } from "@/content/landing";
import { SITE_URL } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph, serviceNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const WP = "/wp-content/uploads";
const body = "text-[15px] leading-[1.75] text-muted md:text-[16px]";

export function landingMetadata(page: LandingPage) {
  return pageMetadata({ path: page.path, title: page.title, description: page.description });
}

/** Renders a block with the heading level the live page uses for it. */
function H({ as: Tag, className, children }: { as: HeadingTag; className?: string; children: React.ReactNode }) {
  return <Tag className={className}>{children}</Tag>;
}

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
    </svg>
  );
}

function QuoteButtons({ second, secondHref = "/contact-us/" }: { second: string; secondHref?: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link
        href="/contact-us/"
        className="inline-flex h-[50px] items-center gap-2 rounded-lg bg-brand px-6 font-heading text-[15px] font-bold text-ink transition hover:brightness-95"
      >
        Get a Free Quote <Arrow />
      </Link>
      <Link
        href={secondHref}
        className="inline-flex h-[50px] items-center gap-2 rounded-lg bg-ink px-6 font-heading text-[15px] font-bold text-brand transition hover:bg-navy"
      >
        {second}
      </Link>
    </div>
  );
}

function FactIcon({
  name,
  className = "mx-auto size-8 text-brand-dark",
}: {
  name: "award" | "factory" | "pin" | "fence" | "sign";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "award" ? (
        <>
          <circle cx="12" cy="9" r="6" />
          <path d="m9.5 14.5-1.5 7 4-2 4 2-1.5-7" />
        </>
      ) : name === "fence" ? (
        <path d="M4 21V7l2-2.5L8 7v14M10 21V7l2-2.5L14 7v14M16 21V7l2-2.5L20 7v14M2 11h20M2 17h20" />
      ) : name === "sign" ? (
        <>
          <rect x="3" y="4" width="18" height="10" rx="1.5" />
          <path d="M7 9h10M8 14v6M16 14v6" />
        </>
      ) : name === "factory" ? (
        <>
          <path d="M2 21V10l6 3.5V10l6 3.5V5h3l1 6h4v10H2Z" />
          <path d="M6 17h2M11 17h2M16 17h2" />
        </>
      ) : (
        <>
          <path d="M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5Z" />
          <circle cx="12" cy="10" r="2.6" />
        </>
      )}
    </svg>
  );
}

/** Groups consecutive list items so they render as one <ul>. */
function groupBlocks(blocks: LandingPage["article"]) {
  const out: ({ type: "h2" | "h3" | "p"; text: string } | { type: "ul"; items: string[] })[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type === "li") {
      if (last?.type === "ul") last.items.push(b.text);
      else out.push({ type: "ul", items: [b.text] });
    } else out.push(b as { type: "h2" | "h3" | "p"; text: string });
  }
  return out;
}

/** Service names for the Service schema on each landing page. */
const SERVICE_NAMES: Record<string, string> = {
  "/signage/": "Signage Design, Manufacture & Installation",
  "/outdoor-signage-dubai/": "Outdoor Signage",
  "/exhibition-stands-dubai/": "Exhibition Stand Design & Build",
  "/construction-fencing-dubai/": "Construction Fencing & Site Hoarding",
  "/pvc-fencing-dubai/": "PVC Fencing",
  "/event-production-dubai/": "Event Production & Event Setup",
  "/hoarding-dubai/": "Hoarding Design, Supply & Installation",
};

export function ServiceLanding({ page }: { page: LandingPage }) {
  const crumbs = breadcrumbTrail(page.path, page.crumb);
  const faqNode = page.faqs && {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${page.path}#faq`,
    mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const others = specialties.filter((s) => s.href !== page.path);

  return (
    <>
      <JsonLd
        data={pageGraph({
          path: page.path,
          title: page.title,
          description: page.description,
          extra: [
            serviceNode({ path: page.path, name: SERVICE_NAMES[page.path] ?? page.crumb, description: page.description }),
            ...(faqNode ? [faqNode] : []),
          ],
        })}
      />
      <BreadcrumbSchema path={page.path} title={page.crumb} />
      <PageBanner image={page.bannerImage} title={page.banner} titleAs={page.bannerAs} crumbs={crumbs} overlay />

      {/* Intro + image */}
      <section className="relative isolate overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute left-[-180px] top-10 -z-10 hidden size-[360px] rounded-full bg-[#fef6da] lg:block"
        />
        <div className="container-site grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1fr_572px] lg:gap-16">
          <div>
            <H as={page.tags.aboutEyebrow} className="eyebrow text-ink-2">
              About <span className="text-gold-ink">PROFESSIONAL NEON</span>
            </H>
            <H
              as={page.tags.introHeading}
              className="mt-3 max-w-[540px] font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.01em] text-ink-2 md:text-[36px]"
            >
              {page.introHeading}
            </H>
            {page.intro ? (
              <>
                <p className={`mt-5 max-w-[540px] ${body}`}>{page.intro.text}</p>
                <QuoteButtons second={page.intro.second.label} secondHref={page.intro.second.href} />
              </>
            ) : (
              <>
                <p className={`mt-5 max-w-[540px] ${body}`}>
                  Professional Neon Advertising delivers premium signage, hoardings, event setups, and complete indoor &amp; outdoor
                  branding solutions — all crafted with over 17 years of experience.
                </p>
                <QuoteButtons second="Let’s Start Your Project" />
              </>
            )}
          </div>

          {/* Right side: Image for both page.intro and fallback */}
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] shadow-[0_18px_40px_-14px_rgba(13,23,29,0.35)]">
              <Image
                src={page.intro?.image.src ?? page.bannerImage}
                alt={page.intro?.image.alt ?? ""}
                fill
                sizes="(min-width: 1024px) 572px, 92vw"
                quality={85}
                className="object-cover"
                style={
                  page.intro?.image.position
                    ? { objectPosition: page.intro.image.position }
                    : undefined
                }
              />
            </div>
            {page.intro?.image.caption && (
              <figcaption className="mt-3 text-[14px] text-muted">
                {page.intro.image.caption}
              </figcaption>
            )}
          </figure>
        </div>

        {page.intro?.features && (
          <div className="container-site pb-10 md:pb-12">
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {page.intro.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2.5 font-heading text-[14px] font-bold text-ink-2 md:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-brand text-ink"
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className="size-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2.8 6.2 5 8.3l4.2-4.6" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Bottom facts strip (uses page.intro.facts if present, otherwise fallback strip) */}
        <div className="container-site pb-16 md:pb-24">
          {page.intro?.facts ? (
            <ul className="grid gap-6 border-t border-line pt-8 text-center sm:grid-cols-3 md:pt-10">
              {page.intro.facts.map((f) => (
                <li key={f.title}>
                  <FactIcon name={f.icon} />
                  <p className="mt-3 font-heading text-[18px] font-bold text-ink-2 md:text-[20px]">{f.title}</p>
                  <p className="mt-1 text-[14px] text-muted md:text-[15px]">{f.note}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-6 border-t border-line pt-8 text-center sm:grid-cols-3 md:pt-10">
              <li className="flex flex-col items-center">
                <svg
                  aria-hidden="true"
                  className="h-7 w-7 text-gold-ink"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="5" />
                  <path d="M8.5 12.5 7 21l5-2.5L17 21l-1.5-8.5" />
                </svg>
                <p className="mt-3 font-heading text-[18px] font-bold text-ink-2 md:text-[20px]">Since 2006</p>
                <p className="mt-1 text-[14px] text-muted md:text-[15px]">Company experience</p>
              </li>

              <li className="flex flex-col items-center">
                <svg
                  aria-hidden="true"
                  className="h-7 w-7 text-gold-ink"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 20h16" />
                  <path d="M6 16h12v4H6z" />
                  <path d="M12 4v8" />
                  <path d="M9 8h6" />
                  <path d="M10.5 12 12 14.5 13.5 12" />
                </svg>
                <p className="mt-3 font-heading text-[18px] font-bold text-ink-2 md:text-[20px]">
                  In-House Fabrication
                </p>
                <p className="mt-1 text-[14px] text-muted md:text-[15px]">Custom design &amp; production</p>
              </li>

              <li className="flex flex-col items-center">
                <svg
                  aria-hidden="true"
                  className="h-7 w-7 text-gold-ink"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <p className="mt-3 font-heading text-[18px] font-bold text-ink-2 md:text-[20px]">Across UAE</p>
                <p className="mt-1 text-[14px] text-muted md:text-[15px]">Delivery &amp; installation</p>
              </li>
            </ul>
          )}
        </div>
      </section>


      {/* Solutions: project carousel, or category cards on the Signage page */}
      <section className="relative isolate overflow-hidden bg-surface py-16 md:py-24">
        <div className="container-site">
          {/* <div className="mx-auto max-w-[820px] text-center">
            <H as={page.tags.eyebrow} className="eyebrow">
              {page.solutions.eyebrow}
            </H>
            <h2 className="mt-3 font-heading text-[26px] font-bold leading-[1.25] tracking-[-0.01em] text-ink-2 md:text-[38px]">
              {page.solutions.heading}
            </h2>
            <p className={`mt-3 ${body}`}>
              {page.solutions.text ?? "Bring your brand to life with custom-made, high-quality signs for every business need:"}
            </p>
          </div> */}

          {/* {page.solutionTiles && (
            <ul className={`mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 ${page.solutionTiles.length % 5 === 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
              {page.solutionTiles.map((t) => (
                <li
                  key={t.title}
                  className="rounded-2xl border-t-[3px] border-brand bg-white p-4 shadow-[0_6px_22px_-10px_rgba(13,23,29,0.25)] md:p-5"
                >
                  <FactIcon name={page.solutionTileIcon ?? "fence"} className="size-6 text-brand-dark md:size-7" />
                  <p className="mt-3 font-heading text-[14px] font-bold leading-snug text-ink-2 md:text-[16px]">{t.title}</p>
                  <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-snug text-muted md:text-[13.5px]">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-3 shrink-0 text-brand-dark" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.8 8.4 6.3 12l7-7.6" />
                    </svg>
                    {t.note}
                  </p>
                </li>
              ))}
            </ul>
          )} */}

          {page.cards ? (
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {page.cards.map((c) => (
                <li key={c.title}>
                  <Link href={c.href} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={c.image}
                      alt={`${c.title} by Professional Neon`}
                      fill
                      sizes="(min-width: 1024px) 285px, (min-width: 768px) 31vw, 46vw"
                      quality={65}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,11,0)_35%,rgba(5,8,11,0.88)_100%)]" />
                    <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                      <span className="block font-heading text-[16px] font-bold leading-tight text-white md:text-[20px]">{c.title}</span>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand">
                        View Now <Arrow className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto mt-10 max-w-[1180px]">
              <PortfolioGallery images={page.gallery} />
            </div>
          )}

          <p className="mx-auto mt-10 max-w-[820px] text-center font-heading text-[17px] font-semibold text-ink-2 md:text-[20px]">
            From creative design to professional installation — we handle it all with precision and speed.
          </p>
        </div>
      </section>

      {/* Long-form copy */}
      {page.articleLayout === "sections" && <ArticleSections article={page.article} />}
      {page.article.length > 0 && page.articleLayout !== "sections" && (
        <section className="container-site max-w-[1000px] py-16 md:py-24">
          <div className={`space-y-4 ${body}`}>
            {groupBlocks(page.article).map((b, i) =>
              b.type === "h2" ? (
                <h2 key={i} className="!mt-12 font-heading text-[26px] font-bold leading-[1.25] tracking-[-0.01em] text-ink-2 first:!mt-0 md:text-[34px]">
                  {b.text}
                </h2>
              ) : b.type === "h3" ? (
                <h3 key={i} className="!mt-9 font-heading text-[20px] font-bold text-ink-2 md:text-[24px]">
                  {b.text}
                </h3>
              ) : b.type === "ul" ? (
                <ul key={i} className={`list-disc space-y-1 pl-5 marker:text-brand-dark ${b.items.length > 9 ? "gap-x-10 sm:columns-2 lg:columns-3" : ""}`}>
                  {b.items.map((t) => (
                    <li key={t} className="break-inside-avoid">
                      <RichText text={t} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="whitespace-pre-line">
                  <RichText text={b.text} />
                </p>
              ),
            )}
          </div>

          {page.faqs && (
            <div className="mt-12 rounded-2xl bg-ink p-6 text-white md:p-10">
              <h3 className="font-heading text-[22px] font-bold md:text-[26px]">Frequently Asked Questions</h3>
              <div className="mt-4">
                <FaqAccordion
                  questionAs="div"
                  items={page.faqs.map((f) => ({ question: f.q, answer: <p>{plainText(f.a)}</p> }))}
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* Other services */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-[820px] text-center">
            <H as={page.tags.eyebrow} className="eyebrow">
              Professional Neon
            </H>
            <h2 className="mt-3 font-heading text-[26px] font-bold leading-[1.25] tracking-[-0.01em] text-ink-2 md:text-[38px]">
              {page.specialize}
            </h2>
            <p className={`mt-3 ${body}`}>We also specialize in:</p>
          </div>
          <ul className={`mt-10 grid grid-cols-2 gap-4 md:gap-6 ${others.length > 4 ? "lg:grid-cols-5" : "md:grid-cols-4"}`}>
            {others.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group block overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_-8px_rgba(13,23,29,0.25)]">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 230px, 46vw"
                      quality={60}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-2 px-4 py-3.5 font-heading text-[14px] font-bold leading-snug text-ink-2 md:text-[15px]">
                    {s.title}
                    <Arrow className="size-4 shrink-0 text-gold-ink transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center font-heading text-[17px] font-semibold text-ink-2 md:text-[20px]">
            One partner for all your visibility and branding needs.
          </p>
        </div>
      </section>


      {/* Why choose us */}
      <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-24">
        <Image src="/images/bg/why-choose.webp" alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover" />
        <div className="container-site grid items-center gap-10 lg:grid-cols-[560px_1fr] lg:gap-14">
          <Image
            src={`${WP}/2025/10/17-01-Large-1024x501.jpg`}
            alt="Retail kiosks, exhibition stands and signage projects by Professional Neon"
            width={1024}
            height={501}
            sizes="(min-width: 1024px) 560px, 92vw"
            quality={65}
            className="h-auto w-full rounded-2xl"
          />
          <div>
            <H as={page.tags.why} className="font-heading text-[26px] font-bold leading-[1.25] md:text-[34px]">
              {page.why}
            </H>
            <ul className="mt-6 space-y-3">
              {whyPoints.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] text-white/80 md:text-[16px]">
                  <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-ink">
                    <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.8 6.2 5 8.3l4.2-4.6" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand headingAs={page.tags.cta} />
    </>
  );
}

/** Closing call-to-action band shared by the landing pages. */
export function CtaBand({ headingAs = "h2" }: { headingAs?: HeadingTag }) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy py-16 text-center text-white md:py-20">
        <Image src="/images/bg/pattern-dark.jpg" alt="" fill sizes="100vw" quality={50} className="-z-10 object-cover opacity-70" />
        <div className="container-site">
          <H as={headingAs} className="font-heading text-[26px] font-bold leading-[1.25] text-brand md:text-[38px]">
            🚀 Ready to Make Your Brand Stand Out?
          </H>
          <p className="mt-3 text-[15px] text-white/80 md:text-[17px]">Let’s create signage that gets noticed and lasts.</p>
          <div className="flex justify-center [&>div]:justify-center">
            <QuoteButtons second="Talk to Our Expert" />
          </div>
        </div>
      </section>
    </>
  );
}
