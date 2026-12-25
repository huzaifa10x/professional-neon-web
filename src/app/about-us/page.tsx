import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { ConsultationCard } from "@/components/home/Sections";
import { Eyebrow, PageBanner } from "@/components/pages/PageBanner";
import { StatsBand } from "@/components/pages/StatsBand";
import { aboutPage as page } from "@/content/about";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: page.path, title: page.title, description: page.description });

const crumbs = breadcrumbTrail(page.path);

const body = "text-[15px] leading-[1.75] text-muted md:text-[16px]";

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({ path: page.path, title: page.title, description: page.description, type: "AboutPage" })}
      />
      <BreadcrumbSchema path={page.path} />
      <PageBanner image="/images/pages/about-banner-stand.webp" title="About Us" titleAs="p" crumbs={crumbs} overlay />

      {/* About the company + downloads */}
      <section className="container-site grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1fr_700px] lg:gap-16">
        <div>
          {/* The live page's h1 is this label, so it stays the h1 here. */}
          <Eyebrow as="h1">About Professional Neon</Eyebrow>
          <h2 className="heading-2 mt-3">{page.company.heading}</h2>
          <p className={`mt-5 ${body}`}>{page.company.text}</p>

          <h2 className="mt-10 font-heading text-[24px] font-bold text-ink-2 md:text-[28px]">Download Section</h2>
          <ul className="mt-4 space-y-2">
            {page.downloads.map((d) => (
              <li key={d.label}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center gap-4 py-1 font-heading text-[16px] font-bold tracking-[0.02em] text-gold-ink transition-colors hover:text-ink md:text-[18px]"
                >
                  <Image src="/images/icons/pages/doc.webp" alt="" width={24} height={24} className="size-6" />
                  {d.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-10">
          <div className="relative aspect-[785/690] overflow-hidden rounded-[28px]">
            <Image
              src="/images/pages/about-team.webp"
              alt="Professional Neon team members reviewing a project on a tablet"
              fill
              sizes="(min-width: 1024px) 500px, 92vw"
              className="object-cover object-[center_30%]"
            />
          </div>
          <ConsultationCard className="absolute bottom-0 right-4 sm:right-6" />
        </div>
      </section>

      {/* What we do */}
      <section className="container-site grid gap-12 pb-16 md:grid-cols-2 md:gap-16 md:pb-24">
        {page.columns.map((col) => (
          <div key={col.heading}>
            <Image src={col.icon} alt="" width={64} height={64} className="size-14 object-contain" />
            <h3 className="mt-5 font-heading text-[22px] font-bold text-ink-2 md:text-[26px]">{col.heading}</h3>
            <div className={`mt-4 space-y-4 ${body}`}>
              {col.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <StatsBand icons={page.statIcons} values={["10k", "1000", "10k", "10"]} />

      {/* Strengths */}
      <section className="container-site py-16 md:py-24">
        <p className="text-center font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-gold-ink">Our Strengths</p>
        <h2 className="heading-2 mt-2 text-center">Why Choose Professional Neon</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.strengths.map((s) => (
            <li
              key={s.title}
              className="rounded-2xl bg-surface px-6 py-3 text-center transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(13,23,29,0.35)]"
            >
              <Image src={s.icon} alt="" width={64} height={64} className="mx-auto size-14 object-contain" />
              <h3 className="mt-3 font-heading text-[19px] font-bold text-ink-2 md:text-[21px]">{s.title}</h3>
              <p className="mt-3 text-xs leading-[1.65] text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
