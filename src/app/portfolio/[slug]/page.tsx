import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, PageBanner } from "@/components/pages/PageBanner";
import { PortfolioGallery } from "@/components/pages/PortfolioGallery";
import { RelatedWork } from "@/components/pages/RelatedWork";
import { getPortfolioPage, portfolioPages } from "@/content/portfolio";
import { galleryImageSrc } from "@/lib/portfolio-images";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return portfolioPages.map((p) => ({ slug: p.slug }));
}

/** First sentence(s) of the page text, cut to search-snippet length. */
function describe(text: string) {
  if (text.length <= 158) return text;
  const cut = text.slice(0, 155);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const page = getPortfolioPage((await params).slug);
  if (!page) return {};
  const firstParagraph = page.body.find((b) => b.type === "p")?.text ?? page.heading;
  return pageMetadata({
    path: `/portfolio/${page.slug}/`,
    title: page.title,
    description: describe(firstParagraph),
  });
}

/** ALL-CAPS headings from WordPress read better in sentence case, as in the design. */
const isShouting = (s: string) => s === s.toUpperCase();

export default async function PortfolioPage({ params }: PageProps<"/portfolio/[slug]">) {
  const page = getPortfolioPage((await params).slug);
  if (!page) notFound();

  const path = `/portfolio/${page.slug}/`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.name, path },
  ];
  const images = page.gallery.map((g) => ({ src: galleryImageSrc(page.slug, g.src), alt: g.alt }));

  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title: page.title,
          description: describe(page.body.find((b) => b.type === "p")?.text ?? page.heading),
          crumbs,
          type: "CollectionPage",
        })}
      />
      <PageBanner image="/images/pages/portfolio-banner.webp" eyebrow={page.name} title={page.name} crumbs={crumbs} />

      <div className="relative isolate overflow-hidden">
        <Image src="/images/bg/city-light.webp" alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover object-top opacity-50" />

        <section className="mx-auto max-w-[1180px] px-6 pt-14 md:px-12 md:pt-20" aria-label={`${page.name} gallery`}>
          <PortfolioGallery images={images} />
        </section>

        <section className="container-site max-w-[1000px] py-14 md:py-20">
          {/* The live page's h1 is this "Portfolio" label. */}
          <Eyebrow as="h1" className="!text-brand-dark after:h-[3px] after:max-w-[540px] after:flex-1 after:bg-brand/70 md:!text-[22px]">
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
        </section>

        <RelatedWork />
      </div>
    </>
  );
}
