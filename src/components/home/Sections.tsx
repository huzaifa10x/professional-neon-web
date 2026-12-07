import Image from "next/image";
import Link from "next/link";
import { about, faqs, projects, reviews, services, whyChoose } from "@/content/home";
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

export function AboutSection() {
  return (
    <section className="container-site grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1fr_572px] lg:gap-16">
      <div>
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

      <div className="relative pb-8">
        <div className="relative aspect-[572/357] overflow-hidden rounded-xl">
          <VideoFacade {...about.video} />
        </div>
        <ConsultationCard className="absolute -bottom-1 right-4 sm:right-[-12px]" />
      </div>
    </section>
  );
}

function Tile({ label, icon, className = "", big = false }: { label: string; icon: string; className?: string; big?: boolean }) {
  return (
    <div className={`glow-card relative overflow-hidden rounded-xl ${className}`}>
      <span aria-hidden="true" className="absolute -bottom-16 -left-10 size-56 rounded-full bg-brand/25 blur-[64px]" />
      <Image
        src={icon}
        alt=""
        width={96}
        height={96}
        className={`absolute ${big ? "right-6 top-6 size-16 sm:size-24" : "right-3 top-3 size-10 sm:right-6 sm:top-6 sm:size-24"}`}
      />
      <p className="absolute bottom-3 left-3 font-display text-[14px] font-semibold text-white sm:bottom-5 sm:left-5 sm:text-[18px]">{label}</p>
    </div>
  );
}

export function SignageSolutions() {
  return (
    <section className="container-site grid items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[572px_1fr] lg:gap-14">
      <div className="relative pb-10">
        <div className="grid grid-cols-12 gap-3.5">
          <div className="relative col-span-7 aspect-[4/4.3] overflow-hidden rounded-2xl bg-neutral-100 shadow-sm">
            <Image
              src="/images/images/image32324.webp"
              alt="Retail display kiosk signage in Dubai mall"
              fill
              sizes="(max-width: 1024px) 58vw, 28vw"
              quality={82}
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="col-span-5 flex flex-col gap-3.5">
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-neutral-100 shadow-sm">
              <Image
                src="/images/images/imager24433.webp"
                alt="Illuminated exhibition counter signage"
                fill
                sizes="(max-width: 1024px) 42vw, 20vw"
                quality={80}
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-neutral-100 shadow-sm">
              <Image
                src="/images/images/image2342.webp"
                alt="Custom commercial display booth"
                fill
                sizes="(max-width: 1024px) 42vw, 20vw"
                quality={80}
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
        <ConsultationCard className="absolute bottom-0 left-4" />
      </div>

      <div>
        <h2 className="heading-2 !text-[28px] md:!text-[32px]">Our Signage Solutions</h2>
        <div className={`mt-5 space-y-4 ${bodyText}`}>
          <p>
            As one of the{" "}
            <Link href="/signage-company-in-dubai/" className="prose-link">
              top signage suppliers Dubai
            </Link>
            , we have an extensive array of signage and branding services for businesses with various needs. Every project is
            produced by using only the latest machinery, such as CNC routers, laser cutters, large format printers, and water-jet
            machines. Our services guarantee accurate fabrication and long-lasting quality.
          </p>
          <p>
            Our signage company Sharjah conveniently located in Emirates Industrial City has earned its reputation for local
            enterprises and international firms. Our presence across Sharjah and Dubai enables us to provide efficient service. We
            can offer dependable support for our clients throughout the UAE.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-24">
      <Image src="/images/bg/skyline-dark.jpg" alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover" />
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
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-2 py-7 ${idx % 2 ? "border-l border-white/10 pl-6 md:pl-8" : ""} ${idx === 2 ? "md:border-l md:border-white/10 md:pl-8" : ""
                } max-md:[&:nth-child(n+3)]:border-t max-md:[&:nth-child(n+3)]:border-white/10`}
            >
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
    <section className="bg-surface py-16 md:py-24" aria-label="Our services">
      <div className="container-site grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.id} id={service.id} className="flex flex-col rounded-xl border border-line bg-white p-7">
            <span className="grid size-12 place-items-center rounded-lg bg-brand/15">
              <Image src={service.icon} alt="" width={24} height={24} />
            </span>
            <h3 className="mt-5 font-heading text-[20px] font-bold leading-[30px] tracking-[-0.01em] text-ink-2">{service.title}</h3>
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

export function FaqSection() {
  const items = faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer.map((para) => {
      const [before, after] = para.split("{exhibition stands}");
      return (
        <p key={para.slice(0, 24)}>
          {after === undefined ? (
            para
          ) : (
            <>
              {before}
              <Link href="/exhibition-stands-dubai/" className="font-semibold text-brand hover:underline">
                exhibition stands
              </Link>
              {after}
            </>
          )}
        </p>
      );
    }),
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
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="container-site py-16 md:py-24">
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
                <h3 className="font-heading text-[18px] font-bold leading-[27px] tracking-[-0.01em] text-ink-2">{project.title}</h3>
                <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-ink transition-colors group-hover:text-brand-dark">
                  Read More
                  <Image src="/images/icons/arrow-right.svg" alt="" width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <p className="eyebrow text-center">Clients Feedback</p>
        <h2 className="heading-2 mt-2 text-center">Our Clients Reviews</h2>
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
                    <figcaption className="min-w-0 flex-1 truncate text-[15px] font-semibold text-ink-2">{review.name}</figcaption>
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
