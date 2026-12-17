import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageBanner } from "@/components/pages/PageBanner";
import { getPortfolioPage } from "@/content/portfolio";
import { SITE_URL } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/portfolios/";
const title = "Our Work: Signage, Fencing & Events | Professional Neon";
// The live page's meta description has been replaced with spam, so this one is written fresh.
const description =
  "See our work: signs and 3D letters, site hoardings and fencing, exhibition stands, event backdrops and vehicle branding across Dubai and Sharjah.";

export const metadata = pageMetadata({ path, title, description });

const crumbs = breadcrumbTrail(path);

/** Same order as the live portfolio grid. */
const order = [
  "pvc-fence",
  "audio-visual",
  "fencing-hoardings",
  "fencing",
  "restaurant-sign",
  "reception-sign",
  "metal-signs",
  "acrylic-sign",
  "vehicle-branding",
  "traffic-car-parking-signs",
  "emg-caution-signs",
  "directional-sign",
  "building-directory-sign",
  "construction-sign",
  "3d-letters",
  "external-signage",
  "exhibition-stands-dubai",
  "3d-mockup",
  "event-backdrop",
];

const items = order.map((slug) => {
  const page = getPortfolioPage(slug)!;
  const cover = page.gallery[0];
  return { slug, name: page.name, image: cover.src, alt: cover.alt };
});

export default function PortfoliosPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title,
          description,
          type: "CollectionPage",
          extra: [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}${path}#list`,
              itemListElement: items.map((it, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: it.name,
                url: `${SITE_URL}/portfolio/${it.slug}/`,
              })),
            },
          ],
        })}
      />
      <BreadcrumbSchema path={path} />
      {/* The live page has no h1, so the banner title is the h1 here. */}
      <PageBanner image="/images/pages/portfolio-stage.webp" photo title="Portfolios" titleAs="h1" crumbs={crumbs} />

      <section className="relative isolate overflow-hidden py-16 md:py-24">
        <Image src="/images/bg/city-light.webp" alt="" fill sizes="100vw" quality={60} loading="eager" className="-z-10 object-cover object-top opacity-50" />
        <ul className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.slug}>
              <Link
                href={`/portfolio/${it.slug}/`}
                className="group block overflow-hidden rounded-2xl border-2 border-line bg-white p-1.5 transition hover:border-brand"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={it.image}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
                    quality={65}
                    loading={i < 3 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-4">
                  <h2 className="font-heading text-[18px] font-bold text-ink md:text-[20px]">{it.name}</h2>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-gold-ink">
                    Read More
                    <svg viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
