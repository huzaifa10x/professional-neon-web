import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { about, faqLinkPattern, faqs, homeServices, projects, reviews, services, whyChoose } from "@/content/home";
import { HeroFeatureIcon } from "@/components/icons";
import { contact } from "@/lib/site";
import { CountUp, Expandable, FaqAccordion, ReviewTrack, VideoFacade } from "./Interactive";

export function ConsultationCard({ className = "" }: { className?: string }) {
  return (
    <a
      href={contact.phones.landline.href}
      className={`flex items-center gap-3 rounded-lg border border-line bg-white py-3 pl-4 pr-6 shadow-[0_14px_34px_-18px_rgba(13,23,29,0.4)] transition hover:-translate-y-0.5 ${className}`}
    >
      <span className="grid size-10 place-items-center rounded-md bg-brand">
        <Image src="/images/icons/consult-phone.svg" alt="" width={18} height={18} />
      </span>
      <span>
        <span className="block text-[14px] font-semibold leading-[17.5px] text-ink-2">Get Consultation</span>
        <span className="block text-[12.5px] font-semibold text-gold-ink">{contact.phones.landline.consult}</span>
      </span>
    </a>
  );
}

const bodyText = "text-[14.5px] leading-[24.6px] text-muted";

/** Soft yellow circles at the page edges (desktop only). */
function Blob({ className }: { className: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute -z-10 hidden rounded-full bg-[#fef6da5d] lg:block ${className}`} />;
}

export function OurServices() {
  return (
    <section
      className="relative isolate overflow-hidden py-10 md:pb-24 md:pt-12"
      aria-labelledby="our-services"
    >
      <Blob className="right-[-115px] top-[40px] size-[160px] md:top-[24px] md:size-[238px]" />

      <div className="mx-auto max-w-[1440px] px-4 md:px-6 xl:px-10">
        {/* Eyebrow */}
        <p className="flex items-center justify-center gap-3 font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-ink-2/85 md:gap-5 md:text-[18px] md:tracking-[0.28em]">
          <span className="h-[1.5px] w-8 bg-brand md:w-[115px]" aria-hidden="true" />
          Our Services
          <span className="h-[1.5px] w-8 bg-brand md:w-[115px]" aria-hidden="true" />
        </p>

        {/* Main Title */}
        <p
          id="our-services"
          className="mt-2 text-center font-heading text-[24px] font-bold leading-[1.15] tracking-[-0.015em] text-ink md:mt-3 md:text-[50px]"
        >
          Complete Solutions <span className="text-brand">for your Brand</span>
        </p>

        {/* Subtitle */}
        <p className="mx-auto mt-1.5 max-w-[960px] text-center font-heading text-[13px] font-semibold leading-snug text-muted md:mt-2.5 md:text-[20px]">
          From concept to creation, we bring your vision to life with innovative and impactful solutions.
        </p>

        {/* Cards: two columns on phones, three on tablets, all six services in one line on desktop. */}
        <ul className="mx-auto mt-7 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-5 md:mt-12 md:grid-cols-3 md:gap-y-8 lg:grid-cols-6 lg:gap-x-4 lg:gap-y-6 xl:gap-x-5">
          {homeServices.map((s) => (
            <li key={s.title} className="relative mx-auto flex w-full max-w-[280px] md:max-w-none">
              {s.popular && (
                <span className="absolute left-1/2 top-0 z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-brand px-2.5 py-1 font-heading text-[10px] font-bold text-ink shadow-[0_4px_10px_rgba(13,23,29,0.18)] md:gap-1.5 md:px-4 md:py-1.5 md:text-[13px]">
                  <svg viewBox="0 0 16 16" className="size-3 md:size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <path d="m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.8Z" />
                  </svg>
                  Most Popular
                </span>
              )}
              <Link
                href={s.href}
                className={`group flex w-full flex-col overflow-hidden rounded-[16px] pb-3.5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-8px_rgba(13,23,29,0.22)] md:rounded-[22px] md:pb-6 ${
                  s.popular
                    ? "bg-[linear-gradient(180deg,#fff_55%,#fff4d1_100%)] shadow-[0_10px_28px_-6px_rgba(245,168,0,0.35)] ring-1 ring-brand/60"
                    : "bg-white shadow-[0_8px_20px_-6px_rgba(13,23,29,0.14)] md:shadow-[0_10px_28px_-6px_rgba(13,23,29,0.14)]"
                }`}
              >
                {/* Photo */}
                <span className="relative block aspect-[245/160] w-full overflow-hidden rounded-[16px] md:aspect-[340/215] md:rounded-[22px] lg:aspect-[4/3]">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 220px, (min-width: 768px) 31vw, 50vw"
                    quality={75}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>

                {/* Round icon over the photo's lower edge */}
                <span
                  className={`relative z-10 mx-auto -mt-5 grid size-10 place-items-center rounded-full ring-[3px] ring-white shadow-[0_4px_12px_rgba(0,0,0,0.16)] md:-mt-7 md:size-14 md:ring-4 lg:-mt-6 lg:size-12 ${
                    s.popular ? "bg-brand text-ink" : "bg-navy text-brand"
                  }`}
                >
                  <HeroFeatureIcon name={s.icon} className="size-5 md:size-7 lg:size-6" />
                </span>

                <p className="mt-2 px-2 font-heading text-[15px] font-bold leading-tight text-ink md:mt-3 md:px-3 md:text-[20px] lg:min-h-[44px] lg:text-[16px] xl:text-[18px]">
                  {s.title}
                </p>

                <p className="mx-auto mt-1 max-w-[270px] px-2 text-[11px] font-medium leading-[1.4] text-ink-2/85 md:mt-2 md:px-3 md:text-[13px] md:leading-[1.45] lg:text-[11.5px]">
                  {s.text}
                </p>

                {/* Ticked points */}
                <ul className="mx-auto mt-2 space-y-1 px-2 text-left md:mt-3 md:space-y-1.5 lg:px-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5 text-[11px] font-medium leading-snug text-ink-2 md:gap-2 md:text-[13px] lg:text-[11px]">
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-3 shrink-0 text-brand-dark md:size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.8 8.4 6.3 12l7-7.6" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Explore More button */}
                <span className="mt-auto block pt-3 md:pt-5">
                  <span
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full px-4 font-heading text-[12px] font-bold shadow-[0_3px_0_0_#ffc107] transition-colors duration-300 md:h-10 md:gap-2 md:px-6 md:text-[14px] lg:px-4 lg:text-[12px] xl:px-5 ${
                      s.popular ? "bg-brand text-ink shadow-[0_3px_0_0_#e0a100] group-hover:bg-brand-dark" : "bg-navy text-white group-hover:bg-ink"
                    }`}
                  >
                    Explore More
                    <svg viewBox="0 0 16 16" className="size-3 transition-transform duration-300 group-hover:translate-x-1 md:size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 3.5 4.5 4.5L6 12.5" />
                    </svg>
                    <span className="sr-only">: {s.title}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="relative isolate">
      <Blob className="left-[-214px] top-[-40px] size-[428px]" />
      <div className="container-site grid items-center gap-12 py-8 md:py-24 lg:grid-cols-[1fr_572px] lg:gap-16">
        <div className="order-2 lg:order-none">
          {/* One h1 per page: this label is plain text, the heading below is the page's h1. */}
          <p className="eyebrow text-ink-2">
            {about.eyebrowLead} <span className="text-gold-ink">{about.eyebrowBrand}</span>
          </p>
          <h1 className="mt-3 max-w-[520px] font-heading text-[26px] font-bold leading-[1.3] tracking-[-0.01em] text-ink-2 md:text-[30px]">
            {about.heading}
          </h1>
          <div className={`mt-5 space-y-4 ${bodyText}`}>
            <p>
              Established in 2006, Professional Neon is the leading signage company Sharjah. We have been delivering innovative and
              impactful branding solutions in the UAE for 19 years. Our company operates from a fully equipped factory in Emirates
              Industrial City, Sharjah and delivers quality signage,{" "}
              <Link href="/exhibition-stands-dubai/" className="prose-link">
                exhibition
              </Link>{" "}
              and event production across Dubai, Sharjah and the UAE.
            </p>
            <p>
              Over the last number of years, Professional Neon has developed into one of the top signage companies in Dubai who are
              trusted for creativity, innovative technology and executing projects of any scale. As reliable signage suppliers Dubai,
              we take pride in partnering with businesses of all sizes to assist them in what they require. From exciting outdoor signs
              to sizable exhibition stands, our signage company in Sharjah turns ideas into visual moments to help our customers be
              recognized.
            </p>
          </div>
        </div>

        <div className="relative order-1 pb-8 lg:order-none">
          <div className="relative aspect-[574/358] overflow-hidden rounded-[18px]">
            <VideoFacade {...about.video} />
          </div>
          <ConsultationCard className="absolute -bottom-1 right-4 sm:right-[-22px]" />
        </div>
      </div>
    </section>
  );
}

export function SignageSolutions() {
  return (
    <section className="container-site grid items-center gap-12 pb-16 md:pb-28 lg:grid-cols-[584px_1fr] lg:gap-14">
      <div className="relative pb-10">
        <Image
          src="/images/home/signage-kiosks.webp"
          alt="Illuminated retail kiosks and mall displays fabricated by Professional Neon"
          width={1200}
          height={602}
          sizes="(min-width: 1024px) 584px, 92vw"
          quality={70}
          className="h-auto w-full"
        />
        <ConsultationCard className="absolute bottom-0 left-2" />
      </div>

      <div>
        <h2 className="heading-2 !text-[28px] md:!text-[38px]">Our Signage Solutions</h2>
        <p className={`mt-5 ${bodyText}`}>
          As one of the{" "}
          <Link href="/signage/" className="prose-link">
            top signage suppliers Dubai
          </Link>
          , we have an extensive array of signage and branding services for businesses with various needs. Every project is produced
          by using only the latest machinery, such as CNC routers, laser cutters, large format printers, and water-jet machines. Our
          services guarantee accurate fabrication and long-lasting quality. Our signage company Sharjah conveniently located in
          Emirates Industrial City has earned its reputation for local enterprises and international firms. Our presence across
          Sharjah and Dubai enables us to provide efficient service. We can offer dependable support for our clients throughout the
          UAE.
        </p>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-4 pt-16 text-white md:pt-[72px]">
      <Image src="/images/bg/why-choose.webp" alt="" fill sizes="100vw" quality={70} className="-z-10 object-cover" />
      <div className="container-site">
        <h2 className="max-w-[620px] font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.01em] md:text-[38px]">
          {whyChoose.heading[0]} <br className="hidden md:block" />
          {whyChoose.heading[1]}
        </h2>
        <p className="mt-4 max-w-[720px] text-[15px] leading-[24.4px] text-white/65">{whyChoose.intro}</p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.points.map((point) => (
            <li
              key={point.icon}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-[2px] transition-colors hover:border-brand/50"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-brand">
                <Image src={point.icon} alt="" width={20} height={20} />
              </span>
              <p className="mt-5 text-[14px] leading-[23.8px] text-white/75">{point.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-[900px] space-y-1 text-[15px] leading-[24.4px] text-white/65">
          <p>
            Our signage company In Sharjah works hard to provide a quick service to businesses throughout Dubai, Sharjah, and the wider UAE.
          </p>
          <p>
            With knowledge and expertise integrated with creative service provision capability, Professional Neon has built a
            reputation as one of the most reliable <b className="font-bold text-white">signage companies in Sharjah</b> and Dubai.
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {whyChoose.stats.map((stat, idx) => (
            <div key={stat.label} className={`flex flex-col-reverse gap-2 py-7 ${idx % 2 ? "pl-6 md:pl-0" : ""}`}>
              <dt className="font-heading text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/55">{stat.label}</dt>
              <dd className="font-heading text-[36px] font-bold leading-none md:text-[46px]">
                <CountUp value={stat.value} />
                <span className="text-brand">+</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ServiceCards() {
  return (
    <section className="relative isolate overflow-hidden py-16 md:py-[120px]" aria-label="Signage and branding services">
      <Blob className="right-[-170px] top-[80px] size-[340px]" />
      <div className="container-site grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.id} id={service.id} className="flex flex-col rounded-xl border border-line bg-white p-7">
            <span className="grid size-12 place-items-center rounded-lg bg-brand/15">
              <Image src={service.icon} alt="" width={24} height={24} />
            </span>
            <p className="mt-5 font-heading text-[20px] font-bold leading-[30px] tracking-[-0.01em] text-ink-2">{service.title}</p>
            <div className="mt-2">
              <Expandable collapsedHeight={99}>
                <div className={`space-y-3 ${bodyText}`}>
                  <p>{service.intro}</p>
                  {service.list.length > 0 && (
                    <ul className="list-disc space-y-1 pl-5 marker:text-brand-dark">
                      {service.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {service.outro && <p>{service.outro}</p>}
                </div>
              </Expandable>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Renders [text](/path/) markup in FAQ answers as internal links. */
function withLinks(para: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of para.matchAll(faqLinkPattern)) {
    out.push(para.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[2]} className="font-semibold text-gold-ink underline-offset-2 hover:underline">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  out.push(para.slice(last));
  return out;
}

export function FaqSection() {
  const items = faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer.map((para) => <p key={para.slice(0, 24)}>{withLinks(para)}</p>),
  }));

  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-20">
      <Image src="/images/bg/pattern-dark.jpg" alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover" />
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_691px] lg:gap-16">
        <div>
          <p className="eyebrow !text-white/60">
            How <span className="text-brand">We Works</span>
          </p>
          <h2 className="mt-3 font-heading text-[34px] font-bold leading-[1.2] md:text-[42px]">Objectives</h2>
          <Link
            href="/contact-us/"
            className="mt-7 inline-flex h-[46px] items-center gap-3 rounded-lg bg-brand px-5 text-[15px] font-bold text-ink transition hover:brightness-95"
          >
            Get Consultation
            <Image src="/images/icons/btn-arrow.svg" alt="" width={16} height={16} />
          </Link>
        </div>
        <FaqAccordion items={items} questionAs="div" />
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="relative isolate">
      <Blob className="left-[-119px] top-[170px] size-[238px]" />
      <div className="container-site py-16 md:py-24">
        <p className="eyebrow">Our Projects</p>
        <h2 className="heading-2 mt-2">Project We Have Done</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.href}>
              <Link href={project.href} className="group block">
                <div className="relative aspect-[387/290] overflow-hidden rounded-xl bg-navy">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1200px) 387px, (min-width: 768px) 32vw, 92vw"
                    quality={70}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="font-heading text-[18px] font-bold leading-[27px] tracking-[-0.01em] text-ink-2">{project.title}</p>
                  <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-ink transition-colors group-hover:text-brand-dark">
                    Read More
                    <Image src="/images/icons/arrow-right.svg" alt="" width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <p className="eyebrow text-center">Clients Feedback</p>
        <p className="heading-2 mt-2 text-center">Our Clients Reviews</p>
        <div className="mt-10">
          <ReviewTrack>
            {reviews.map((review) => (
              <li
                key={review.name}
                className="w-[86%] shrink-0 snap-start rounded-xl border border-line bg-white p-6 sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]"
              >
                <figure>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy font-display text-[15px] font-bold uppercase text-brand">
                      {review.name.charAt(0)}
                    </span>
                    <figcaption className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-semibold text-ink-2">{review.name}</span>
                      {review.when && <span className="block text-[12.5px] text-muted">{review.when}</span>}
                    </figcaption>
                    <span className="rounded-full border border-line px-2 text-[12px] font-bold leading-[22px] text-muted">Google</span>
                  </div>
                  <div className="mt-4 flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Image key={i} src="/images/icons/star.svg" alt="" width={16} height={16} />
                    ))}
                  </div>
                  <blockquote className="mt-3">
                    <Expandable
                      collapsedHeight={99}
                      moreLabel="Read more"
                      lessLabel="Show less"
                      showArrow={false}
                      buttonClassName="mt-3 text-[13px] font-semibold text-muted hover:text-ink"
                    >
                      <p className="whitespace-pre-line text-[14.5px] leading-[24.6px] text-ink-2">{review.text}</p>
                    </Expandable>
                  </blockquote>
                </figure>
              </li>
            ))}
          </ReviewTrack>
        </div>
      </div>
    </section>
  );
}
