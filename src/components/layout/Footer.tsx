import Image from "next/image";
import Link from "next/link";
import { contact, footerLinks, socials } from "@/lib/site";
import { footerAbout } from "@/content/home";
import { SocialIcon } from "@/components/icons";

function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-10 place-items-center rounded-md bg-brand font-display text-[18px] font-extrabold text-ink">P</span>
      <span>
        <span className={`block font-display text-[15px] font-bold tracking-[0.025em] ${dark ? "text-ink" : "text-white"}`}>
          PROFESSIONAL NEON
        </span>
        <span className="block text-[9.5px] font-bold leading-[12px] tracking-[0.16em] text-brand-dark">ADVERTISING &amp; PRODUCTION</span>
      </span>
    </span>
  );
}

const headingCls = "mb-4 font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-white";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-[14px] text-white/70">
      <Image
        src="/images/bg/footer-skyline.webp"
        alt=""
        fill
        sizes="100vw"
        quality={60}
        className="-z-10 object-cover object-bottom"
      />
      <div className="container-site grid gap-10 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1fr_1fr] lg:gap-12">
        <div>
          <Link href="/">
            <BrandMark />
          </Link>
          <p className="mt-5 max-w-[360px] leading-[24.5px]">{footerAbout}</p>
        </div>

        <div>
          <h2 className={headingCls}>Quick Links</h2>
          <ul className="space-y-[11.5px]">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-center gap-2 hover:text-brand">
                  <Image src="/images/icons/ft-arrow.svg" alt="" width={14} height={14} />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingCls}>Contact Info</h2>
          <ul className="space-y-3">
            <li>
              <a href={contact.phones.mobile.href} className="flex items-start gap-3 hover:text-brand">
                <Image src="/images/icons/ft-phone.svg" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                {contact.phones.mobile.spaced}
              </a>
            </li>
            <li>
              <a href={contact.phones.landline.href} className="flex items-start gap-3 hover:text-brand">
                <Image src="/images/icons/ft-phone.svg" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                {contact.phones.landline.spaced}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-start gap-3 hover:text-brand">
                <Image src="/images/icons/ft-mail.svg" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.mapsUrl} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-brand">
                <Image src="/images/icons/ft-pin.svg" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                {contact.address}
              </a>
            </li>
          </ul>
          <ul className="mt-5 flex gap-2">
            {socials.filter((s) => s.icon === "facebook" || s.icon === "instagram").map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.name}
                  className="grid size-9 place-items-center rounded-md bg-brand text-ink transition hover:brightness-95"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingCls}>Location</h2>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-xl border border-white/10"
            aria-label="Open our location in Google Maps"
          >
            <Image
              src="/images/location-map.png"
              alt="Professional Neon location in Emirates Industrial City, Sharjah"
              width={528}
              height={391}
              sizes="(min-width: 1024px) 264px, (min-width: 640px) 45vw, 90vw"
              className="h-auto w-full transition-transform duration-500 hover:scale-105"
            />
          </a>
        </div>
      </div>

      <div className="container-site flex flex-col items-center gap-2 border-t border-white/10 py-6 text-[12.5px] text-white/50 md:flex-row md:justify-between">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em]">PROFESSIONAL NEON ADVERTISING</p>
        <p>Copyright © {process.env.BUILD_YEAR}. All rights reserved.</p>
        <p>
          Developed by{" "}
          <a href="https://www.10xdigital.ae/" target="_blank" rel="noopener" className="font-semibold text-brand">
            10X Digital
          </a>
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"
    >
      <SocialIcon name="whatsapp" className="size-7" />
    </a>
  );
}
