import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, PageBanner } from "@/components/pages/PageBanner";
import { PortfolioGallery } from "@/components/pages/PortfolioGallery";
import { RelatedWork } from "@/components/pages/RelatedWork";
import { getPortfolioPage, portfolioPages } from "@/content/portfolio";
import { portfolioSeo } from "@/content/portfolio-seo";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return portfolioPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const page = getPortfolioPage((await params).slug);
  if (!page) return {};
  const seo = portfolioSeo[page.slug];
  return pageMetadata({ path: `/portfolio/${page.slug}/`, title: seo.title, description: seo.description });
}

/** ALL-CAPS headings from WordPress read better in sentence case, as in the design. */
const isShouting = (s: string) => s === s.toUpperCase();

export default async function PortfolioPage({ params }: PageProps<"/portfolio/[slug]">) {
  const page = getPortfolioPage((await params).slug);
  if (!page) notFound();

  const path = `/portfolio/${page.slug}/`;
  const crumbs = breadcrumbTrail(path, page.name);
  const seo = portfolioSeo[page.slug];
  const images = page.gallery.map((g) => ({ src: g.src, alt: g.alt }));

  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title: seo.title,
          description: seo.description,
          type: "CollectionPage",
        })}
      />
      <BreadcrumbSchema path={path} title={page.name} />
      <PageBanner image="/images/pages/portfolio-stage.webp" photo eyebrow="Portfolio" title={seo.h1} titleAs="h1" crumbs={crumbs} />

      <div className="relative isolate overflow-hidden">
        <Image src="/images/bg/city-light.webp" alt="" fill sizes="100vw" quality={60} loading="eager" className="-z-10 object-cover object-top opacity-50" />

        <section className="mx-auto max-w-[1180px] px-6 pt-14 md:px-12 md:pt-20" aria-label={`${page.name} gallery`}>
          <PortfolioGallery images={images} />
        </section>

        <section className="container-site max-w-[1000px] py-14 md:py-20">
          <Eyebrow as="p" className="!text-brand-dark after:h-[3px] after:max-w-[540px] after:flex-1 after:bg-brand/70 md:!text-[22px]">
            Portfolio
          </Eyebrow>
          <h2
            className={`mt-4 font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.01em] text-ink md:text-[38px] ${
              isShouting(page.heading) ? "lowercase first-letter:uppercase" : ""
            }`}
          >
            {page.heading}
          </h2>
          <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-ink-2/80 md:text-[17px]">
            {page.body.map((b) =>
              b.type === "h3" ? (
                <h3 key={b.text} className="!mt-8 font-heading text-[17px] font-bold uppercase tracking-[0.04em] text-ink md:text-[19px]">
                  {b.text}
                </h3>
              ) : (
                <p key={b.text.slice(0, 40)}>{b.text}</p>
              ),
            )}
          </div>
          {seo.service && (
            <p className="mt-8 text-[15.5px] md:text-[17px]">
              <Link href={seo.service.href} className="prose-link font-semibold">
                {seo.service.label}
              </Link>{" "}
              covers design, production and installation in detail.
            </p>
          )}
        </section>

        <RelatedWork />
      </div>
    </>
  );
}
