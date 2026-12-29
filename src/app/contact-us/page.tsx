import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Eyebrow } from "@/components/pages/PageBanner";
import { contact } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/contact-us/";
const title = "Contact Professional Neon | Signage Company in Sharjah";
const description =
  "Visit us in Emirates Industrial City, Sharjah, call +971 6 544 2282 or send us a message for signage, hoarding, exhibition and event quotes.";

export const metadata = pageMetadata({ path, title, description });

const crumbs = breadcrumbTrail(path);

/** Live page's Google Maps link for the office pin. */
const mapLink = contact.mapsUrl;

const cards = [
  { title: "Office Location", icon: "pin", text: contact.address, href: mapLink, external: true },
  {
    title: "Give us a Call",
    icon: "phone",
    text: contact.phones.landline.display,
    href: contact.phones.landline.href,
    more: { text: contact.phones.mobile2.display, href: contact.phones.mobile2.href },
  },
  { title: "Send Us A Message", icon: "mail", text: contact.email, href: `mailto:${contact.email}` },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageGraph({ path, title, description, type: "ContactPage" })} />
      <BreadcrumbSchema path={path} />

      {/* Banner with the three contact cards sitting on its curved edge */}
      <section className="relative isolate">
        <div className="relative isolate overflow-hidden bg-ink text-white [border-bottom-left-radius:50%_70px] [border-bottom-right-radius:50%_70px] md:[border-bottom-left-radius:50%_120px] md:[border-bottom-right-radius:50%_120px]">
          <Image
            src="/images/pages/contact-banner-v4.webp"
            alt=""
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            quality={90}
            className="-z-10 object-contain object-[center_55%] md:object-cover md:object-[70%_top]"
          />
          <div className="container-site flex min-h-[300px] flex-col justify-center pb-28 pt-12 md:min-h-[clamp(380px,28vw,540px)] md:pb-36">
            <span className="block h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
            <h1 className="mt-2 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.01em] [text-shadow:0_2px_14px_rgba(0,0,0,0.8),0_1px_3px_rgba(0,0,0,0.7)] md:text-[52px]">Contact Us</h1>
            <nav aria-label="Breadcrumb" className="mt-3 font-heading text-[15px] font-bold [text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)] md:text-[18px]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="text-white hover:text-brand">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-brand">
                  →
                </li>
                <li aria-current="page">Contact</li>
              </ol>
            </nav>
          </div>
        </div>

        <ul className="container-site relative z-10 -mt-20 grid gap-4 md:-mt-24 md:grid-cols-3 md:gap-5">
          {cards.map((c) => (
            <li
              key={c.title}
              className="flex items-center gap-4 rounded-2xl border border-brand/70 bg-[linear-gradient(160deg,#1f2a33_0%,#0b1116_100%)] p-6 text-white shadow-[0_8px_30px_-6px_rgba(252,196,4,0.55)]"
            >
              <Image src={`/images/icons/pages/${c.icon}.webp`} alt="" width={56} height={56} className="size-12 shrink-0 object-contain md:size-14" />
              <div className="min-w-0">
                <h2 className="font-heading text-[20px] font-bold md:text-[22px]">{c.title}</h2>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="mt-1 block break-words py-[3px] text-[14.5px] leading-snug text-white/85 underline underline-offset-2 hover:text-brand"
                >
                  {c.text}
                </a>
                {"more" in c && c.more && (
                  <a href={c.more.href} className="mt-1 block py-[3px] text-[14.5px] leading-snug text-white/85 underline underline-offset-2 hover:text-brand">
                    {c.more.text}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Image + form */}
      <section className="relative isolate overflow-hidden pb-20 pt-16 md:pb-28 md:pt-24">
        <Image src="/images/bg/city-light.webp" alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover object-top opacity-60" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_520px] lg:gap-10">
          <Image
            src="/images/pages/contact-team.webp"
            alt="Professional Neon team ready to help – Let's Talk, we're here for you"
            width={597}
            height={480}
            sizes="(min-width: 640px) 597px, 92vw"
            className="mx-auto h-auto w-full max-w-[597px]"
          />
          <div className="relative rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-30px_rgba(13,23,29,0.35)] md:p-10">
            <Eyebrow as="h2">Contact Us</Eyebrow>
            <p className="mt-3 font-heading text-[30px] font-bold leading-tight text-ink md:text-[38px]">Send Us a Message</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
              Fill Out the form below and our team will get back to you as soon as possible.
            </p>
            <InquiryForm className="mt-7" />
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="relative isolate overflow-hidden bg-navy py-12 text-white md:py-16">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[34%] lg:block">
          <Image src="/images/pages/location-city.webp" alt="" fill sizes="34vw" className="object-cover object-left" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-navy)_0%,rgba(22,34,44,0.55)_35%,rgba(22,34,44,0.15)_100%)]" />
        </div>
        <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_300px]">
          {/* Satellite view of the office area. Google's keyless embed has no tilted 3D mode. */}
          <div className="overflow-hidden rounded-[24px] border-[3px] border-brand">
            <iframe
              src={`https://www.google.com/maps?q=${contact.geo.lat},${contact.geo.lng}&z=17&t=k&hl=en&output=embed`}
              title="Satellite map of Professional Neon in Emirates Industrial City, Sharjah"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[300px] w-full border-0 md:h-[420px]"
            />
          </div>
          <div>
            <Image src="/images/icons/pages/pin.webp" alt="" width={64} height={64} className="size-14 object-contain" />
            <h2 className="mt-4 font-heading text-[26px] font-bold md:text-[30px]">Our Location</h2>
            <p className="mt-3 font-heading text-[16px] font-bold leading-[1.7] md:text-[18px]">
              Emirates Industrial City
              <br />
              Alsajaa Industrial
              <br />
              Sharjah - UAE
            </p>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex h-[54px] items-center gap-3 rounded-full bg-brand px-7 font-heading text-[18px] font-bold text-ink transition hover:brightness-95"
            >
              Get Directions
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
