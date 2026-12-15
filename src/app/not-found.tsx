import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Professional Neon" },
  robots: { index: false, follow: true },
};

const links = [
  { label: "Signage", href: "/signage/", text: "3D letters, shop signs, wayfinding and more" },
  { label: "Outdoor Signage", href: "/outdoor-signage-dubai/", text: "Building, rooftop and façade signs" },
  { label: "Exhibition Stands", href: "/exhibition-stands-dubai/", text: "Custom stands designed and built in-house" },
  { label: "Construction Fencing", href: "/construction-fencing-dubai/", text: "Site hoardings and fencing" },
  { label: "PVC Fencing", href: "/pvc-fencing-dubai/", text: "PVC fences supplied and installed" },
  { label: "Portfolios", href: "/portfolios/", text: "Photos of our recent work" },
];

export default function NotFound() {
  return (
    <section className="container-site py-16 md:py-24">
      <p className="font-heading text-sm font-semibold uppercase tracking-[0.08em] text-gold-ink">Error 404</p>
      <h1 className="mt-2 font-heading text-[32px] font-bold leading-[1.15] text-ink md:text-[44px]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 max-w-[620px] text-[15px] leading-[1.65] text-muted">
        The page may have moved when we updated our website. Try one of our main services below, go back to the{" "}
        <Link href="/" className="prose-link">
          homepage
        </Link>
        , or{" "}
        <Link href="/contact-us/" className="prose-link">
          contact us
        </Link>{" "}
        and we&apos;ll help.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="block h-full rounded-lg border border-line bg-white p-5 transition-colors hover:border-brand"
            >
              <span className="font-heading text-lg font-bold text-ink">{l.label}</span>
              <span className="mt-1 block text-sm text-muted">{l.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
