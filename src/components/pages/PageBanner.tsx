import Image from "next/image";
import Link from "next/link";
import type { Crumb } from "@/lib/schema";

/** Dark banner at the top of inner pages: eyebrow, title and breadcrumb over a full-width image. */
export function PageBanner({
  image,
  title,
  eyebrow,
  crumbs,
  titleAs: Title = "h2",
  overlay = false,
}: {
  image: string;
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  /** Heading level of the title. Matches the live page, where the banner title is not always the h1. */
  titleAs?: "h1" | "h2";
  /** Darken the left side on desktop too, for photos that are not made as banners. */
  overlay?: boolean;
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={image}
          alt=""
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          quality={75}
          className="-z-10 object-cover object-[75%_center] md:object-right"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,8,11,0.92)_0%,rgba(5,8,11,0.78)_55%,rgba(5,8,11,0.35)_100%)] ${
            overlay ? "md:bg-[linear-gradient(90deg,rgba(5,8,11,0.9)_0%,rgba(5,8,11,0.75)_45%,rgba(5,8,11,0.2)_100%)]" : "md:hidden"
          }`}
        />
        <div className="container-site flex min-h-[230px] flex-col justify-center py-12 md:min-h-[clamp(280px,19.8vw,380px)]">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-heading text-[14px] font-semibold uppercase tracking-[0.08em] md:text-[20px]">
              <span className="h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : (
            <span className="block h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
          )}
          <Title className="mt-2 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.01em] md:text-[52px]">{title}</Title>
          <Breadcrumbs crumbs={crumbs} />
        </div>
      </section>
      <div aria-hidden="true" className="h-2.5 bg-[#fde58a] md:h-[13px]" />
    </>
  );
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mt-3">
      <ol className="flex flex-wrap items-center gap-2 font-heading text-[15px] font-bold md:text-[18px]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 && (
                <svg viewBox="0 0 16 16" className="size-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
                </svg>
              )}
              {last ? (
                <span aria-current="page" className="text-white/90">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="text-white/75 hover:text-brand">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Thin gold rule + uppercase label used above section headings. */
export function Eyebrow({
  children,
  as: Tag = "p",
  className = "",
}: {
  children: React.ReactNode;
  as?: "p" | "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag className={`flex items-center gap-3 font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-gold-ink md:text-[15px] ${className}`}>
      <span className="h-[3px] w-10 shrink-0 bg-brand md:w-[56px]" aria-hidden="true" />
      {children}
    </Tag>
  );
}
