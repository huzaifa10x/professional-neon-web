import Image from "next/image";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { JsonLd } from "@/components/JsonLd";
import { PageBanner } from "@/components/pages/PageBanner";
import { RichText } from "@/components/pages/RichText";
import { type LandingPage, specialties } from "@/content/landing";
import { signageCollage, signagePage as doc, signagePhotos } from "@/content/signage-page";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph, serviceNode } from "@/lib/schema";

const wrap = "mx-auto w-[min(1184px,89%)]";
const pad = "py-[clamp(60px,7vw,108px)]";
const h2 = "font-heading text-[clamp(30px,3.25vw,48px)] font-bold leading-[1.1] tracking-[-0.035em] text-balance";
const h3 = "font-heading text-[clamp(22px,2.1vw,30px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance";
const copy = "space-y-[18px] text-[16px] leading-[1.72] text-[#455361] md:text-[17px] [&_strong]:font-semibold [&_strong]:text-ink";
/** Short yellow bar above a section heading. */
const bar = "before:mb-6 before:block before:h-[5px] before:w-16 before:bg-brand before:content-['']";

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t) => (
        <p key={t}>
          <RichText text={t} />
        </p>
      ))}
    </>
  );
}

/** Ticked rows split by hairlines. */
function TickList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t} className={`relative border-b py-3.5 pl-[37px] ${dark ? "border-white/15 text-[#dfe5ea]" : "border-[#8290a537] text-ink"}`}>
          <span aria-hidden="true" className="absolute left-0 top-[17px] grid size-[21px] place-items-center rounded-full bg-brand text-ink">
            <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.8 6.2 5 8.3l4.2-4.6" />
            </svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** One icon per service card, in the document's order. */
const serviceIcons = [
  "M4 20 9 4h6l5 16M7 14h10",
  "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3Z",
  "M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2m4 0h2M8 13h2m4 0h2",
  "M12 2v20M5 5h11l3 3-3 3H5zM19 13H8l-3 3 3 3h11z",
];

/**
 * /signage/: sectioned like the client's reference page, carrying only the writer's document
 * (src/content/signage-page.ts). Apart from the one quote button the document's layout note
 * asks for, no copy of our own belongs here.
 */
export function SignageLanding({ page }: { page: LandingPage }) {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: page.path,
          title: page.title,
          description: page.description,
          extra: [serviceNode({ path: page.path, name: "Signage Design, Manufacture & Installation", description: page.description })],
        })}
      />
      <BreadcrumbSchema path={page.path} title={page.crumb} />
      <PageBanner image={page.bannerImage} title={page.banner} titleAs={page.bannerAs} crumbs={breadcrumbTrail(page.path, page.crumb)} overlay />

      {/* 1. Intro: heading pinned on the left, copy on the right */}
      <section className={`${wrap} ${pad} grid items-start gap-[30px] text-ink md:grid-cols-[0.87fr_1.13fr] md:gap-[7%]`}>
        <div className="md:sticky md:top-28">
          <h2 className={`${h2} ${bar}`}>{doc.intro.heading}</h2>
        </div>
        <div className={copy}>
          <Paragraphs items={doc.intro.paragraphs} />
        </div>
      </section>

      {/* 2. Design & manufacturing: copy and quote button on the left, heading and photo pinned on the right */}
      <section className={`${wrap} ${pad} grid items-start gap-[30px] border-t border-[#dce1e5] text-ink md:grid-cols-[1.13fr_0.87fr] md:gap-[7%]`}>
        <div className="md:sticky md:top-28 md:col-start-2 md:row-start-1">
          <h2 className={`${h2} ${bar}`}>{doc.design.heading}</h2>
          <div className="relative mx-auto mt-[30px] aspect-[1.18] max-w-[500px] overflow-hidden rounded-2xl md:max-w-none">
            <Image src={doc.design.image.src} alt={doc.design.image.alt} fill sizes="(min-width: 768px) 480px, 89vw" quality={85} className="object-cover" />
          </div>
        </div>
        <div className={copy}>
          <Paragraphs items={doc.design.paragraphs} />
          <Link
            href="/contact-us/"
            className="!mt-[30px] inline-flex items-center gap-[18px] rounded-[7px] bg-brand px-[23px] py-4 font-heading text-[15px] font-bold leading-tight text-ink transition hover:brightness-105"
          >
            Get a Free Quote
            <span aria-hidden="true" className="size-2 rotate-45 border-r-2 border-t-2 border-current" />
          </Link>
        </div>
      </section>

      {/* Signage project photos, each opening its portfolio page */}
      <section className={`bg-[#f3f5f6] ${pad}`}>
        <ul className={`${wrap} grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4`}>
          {signagePhotos.map((c) => (
            <li key={c.href}>
              <Link href={c.href} aria-label={c.name} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={c.image}
                  alt={`${c.name} by Professional Neon`}
                  fill
                  sizes="(min-width: 1024px) 285px, (min-width: 768px) 31vw, 46vw"
                  quality={65}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Services: dark band with a card per category */}
      <section className={`bg-[#0d1720] text-white ${pad}`}>
        <div className={wrap}>
          <div className="grid items-center gap-[30px] md:grid-cols-[0.87fr_1.13fr] md:gap-[7%]">
            <h2 className={`${h2} ${bar}`}>{doc.services.heading}</h2>
            <p className="text-[16px] leading-[1.72] text-[#c6cfd7] md:text-[17px] [&_strong]:font-semibold [&_strong]:text-white">
              <RichText text={doc.services.text} />
            </p>
          </div>
          <div className="mt-[52px] grid gap-5 md:grid-cols-2 md:gap-6">
            {doc.services.groups.map((g, i) => (
              <article
                key={g.title}
                className={`rounded-2xl border border-white/10 p-[clamp(24px,3vw,44px)] ${i === 1 || i === 2 ? "bg-[#20303d]" : "bg-[#192632]"}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="mb-[22px] size-[49px] rounded-[10px] bg-brand p-[11px] text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={serviceIcons[i]} />
                </svg>
                <h3 className={h3}>{g.title}</h3>
                <p className="mt-[18px] text-[16px] leading-[1.72] text-[#c6cfd7] md:text-[17px]">{g.text}</p>
                <div className="mt-4 text-[15px] md:text-[16px]">
                  <TickList items={g.items} dark />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Photo band with the section heading, then the document's two columns as cards */}
      <section>
        <div className="relative isolate bg-[#0d1720] py-[74px] text-white">
          <Image src="/images/bg/why-choose.webp" alt="" fill sizes="100vw" quality={60} className="-z-20 object-cover" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[#07142165]" />
          <div className={wrap}>
            <h2 className={`${h2} max-w-[820px] [&_strong]:font-bold [&_strong]:text-brand`}>
              <RichText text={doc.columns.heading} />
            </h2>
          </div>
        </div>
        <div className={`${wrap} ${pad} grid items-start gap-6 text-ink md:grid-cols-2`}>
          {[doc.columns.left, doc.columns.right].map((c) => (
            <div key={c.title} className="h-full rounded-2xl border border-[#dde3e7] border-l-[6px] border-l-brand bg-white p-[clamp(24px,3vw,44px)]">
              <h3 className={h3}>{c.title}</h3>
              <div className={`mt-[22px] ${copy}`}>
                <Paragraphs items={c.paragraphs} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Businesses we serve: heading left, ticked list right */}
      <section className={`bg-[#f3f5f6] text-ink ${pad}`}>
        <div className={`${wrap} grid items-center gap-[30px] md:grid-cols-[0.87fr_1.13fr] md:gap-[7%]`}>
          <div>
            <h2 className={`${h2} [&_strong]:font-bold`}>
              <RichText text={doc.serve.heading} />
            </h2>
            <Image
              src={signageCollage.src}
              alt={signageCollage.alt}
              width={1024}
              height={501}
              sizes="(min-width: 768px) 480px, 89vw"
              quality={65}
              className="mt-[30px] h-auto w-full rounded-2xl"
            />
          </div>
          <div className="text-[16px] md:text-[17px]">
            <TickList items={doc.serve.items} />
          </div>
        </div>
        {/* Photos of the other services, each opening its page */}
        <ul className={`${wrap} mt-[52px] grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5`}>
          {specialties.map((c) => (
            <li key={c.href} className="max-md:last:col-span-2">
              <Link href={c.href} aria-label={c.title} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(min-width: 768px) 220px, 46vw"
                  quality={60}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
