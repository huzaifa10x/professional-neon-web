import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { PageBanner } from "@/components/pages/PageBanner";
import { productsPage as page } from "@/content/products";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: page.path, title: page.title, description: page.description });

const crumbs = breadcrumbTrail(page.path);

const itemText = "text-[14.5px] leading-[1.7] text-muted md:text-[15px]";

function Badge({ icon }: { icon: "chevron" | "check" }) {
  return (
    <span aria-hidden="true" className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-ink">
      <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon === "check" ? "M3.25 6.25 5.1 8.1l3.65-3.9" : "M4.75 3.25 7.5 6 4.75 8.75"} />
      </svg>
    </span>
  );
}

function TwoColumnList({ items, icon }: { items: string[]; icon: "chevron" | "check" }) {
  return (
    <ul className="grid gap-x-12 gap-y-4 md:grid-cols-2">
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3 ${itemText}`}>
          <Badge icon={icon} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={pageGraph({ path: page.path, title: page.title, description: page.description })} />
      <BreadcrumbSchema path={page.path} />
      {/* The live page has no h1, so the banner title is the h1 here. */}
      <PageBanner image="/images/pages/portfolio-stage.webp" photo title="Products" titleAs="h1" crumbs={crumbs} />

      <section className="relative isolate overflow-hidden">
        <span aria-hidden="true" className="absolute right-[-150px] top-24 -z-10 hidden size-[300px] rounded-full bg-[#fef6da] lg:block" />
        <div className="container-site py-16 md:py-24">
          <h2 className="heading-2">{page.heading}</h2>

          <div className="mt-10">
            <TwoColumnList items={page.featured} icon="chevron" />
          </div>

          <ul className="mt-10 space-y-4 border-l-[3px] border-brand/60 pl-6 md:mt-12">
            {page.outdoor.map((t) => (
              <li key={t} className={itemText}>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 md:mt-12">
            <TwoColumnList items={page.interior} icon="check" />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-20">
        <Image src="/images/bg/pattern-dark.jpg" alt="" fill sizes="100vw" quality={50} className="-z-10 object-cover opacity-70" />
        <div className="container-site grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="flex items-start gap-4 font-heading text-[18px] font-bold leading-snug md:text-[20px]">
              <span aria-hidden="true" className="mt-0.5 size-9 shrink-0 rounded-full bg-brand" />
              {page.printing.heading}
            </h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 pl-1">
              {page.printing.items.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[14.5px] text-white/80">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-4 font-heading text-[18px] font-bold md:text-[20px]">
              <span aria-hidden="true" className="size-9 shrink-0 rounded-full bg-brand" />
              {page.acrylic.heading}
            </h3>
            <ul className="mt-6">
              <li className="flex items-start gap-2.5 text-[14.5px] leading-[1.75] text-white/80">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-brand" />
                {page.acrylic.text}
              </li>
            </ul>
          </div>
        </div>
      </section>

    </>
  );
}
