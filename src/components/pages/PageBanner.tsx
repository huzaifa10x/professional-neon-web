import Image from "next/image";
import Link from "next/link";
import type { Crumb } from "@/lib/breadcrumbs";

/** Dark banner at the top of inner pages: eyebrow, title and breadcrumb over a full-width image. */
export function PageBanner({
  image,
  title,
  eyebrow,
  crumbs,
  titleAs: Title = "h2",
  overlay = false,
  photo = false,
  plain = false,
}: {
  image: string;
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  /** Heading level of the title. Matches the live page, where the banner title is not always the h1. */
  titleAs?: "h1" | "h2" | "p";
  /** Darken the left side on desktop too, for photos that are not made as banners. */
  overlay?: boolean;
  /** A plain photo (not a designed banner): placed on the right, with a solid dark area for the
   *  text on the left and a soft fade between them, like the home hero. */
  photo?: boolean;
  /** No dark shade over the photo at any width; the title keeps a soft shadow so it stays readable. */
  plain?: boolean;
}) {
  if (photo)
    return (
      <section className="relative isolate overflow-hidden bg-[#0d1418] text-white">
        <div className="absolute inset-0 -z-10 md:left-[34%]">
          <Image
            src={image}
            alt=""
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 66vw, 100vw"
            quality={80}
            className="object-cover object-[60%_center]"
          />
        </div>
        {/* Mobile: an even dark wash. Desktop: solid behind the text, then a soft fade into the photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[rgba(13,20,24,0.78)] md:bg-transparent md:bg-[linear-gradient(90deg,rgb(13,20,24)_0%,rgb(13,20,24)_34%,rgba(13,20,24,0.85)_44%,rgba(13,20,24,0.45)_58%,rgba(13,20,24,0.12)_74%,rgba(13,20,24,0)_88%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-[linear-gradient(0deg,rgba(13,20,24,0.4),rgba(13,20,24,0))]"
        />
        <div className="container-site flex min-h-[230px] flex-col justify-center py-12 md:min-h-[clamp(280px,19.8vw,380px)]">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-brand md:text-[15px]">
              <span className="h-[2px] w-10 bg-brand md:w-12" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : (
            <span className="block h-[2px] w-10 bg-brand md:w-12" aria-hidden="true" />
          )}
          <Title className="mt-3 max-w-[22ch] font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.015em] [text-shadow:0_2px_16px_rgba(0,0,0,0.35)] md:text-[48px]">
            {title}
          </Title>
          <Breadcrumbs crumbs={crumbs} />
        </div>
      </section>
    );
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
        {!plain && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,8,11,0.92)_0%,rgba(5,8,11,0.78)_55%,rgba(5,8,11,0.35)_100%)] ${
              overlay ? "md:bg-[linear-gradient(90deg,rgba(5,8,11,0.9)_0%,rgba(5,8,11,0.75)_45%,rgba(5,8,11,0.2)_100%)]" : "md:hidden"
            }`}
          />
        )}
        <div className="container-site flex min-h-[230px] flex-col justify-center py-12 md:min-h-[clamp(280px,19.8vw,380px)]">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-heading text-[14px] font-semibold uppercase tracking-[0.08em] md:text-[20px]">
              <span className="h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : (
            <span className="block h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
          )}
          <Title className={`mt-2 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.01em] md:text-[52px] ${plain ? "[text-shadow:0_2px_14px_rgba(0,0,0,0.75),0_1px_3px_rgba(0,0,0,0.6)]" : ""}`}>{title}</Title>
          <div className={plain ? "[text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)]" : undefined}>
            <Breadcrumbs crumbs={crumbs} />
          </div>
        </div>
      </section>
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
