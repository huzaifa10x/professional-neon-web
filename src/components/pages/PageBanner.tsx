import Image from "next/image";
import Link from "next/link";
import type { Crumb } from "@/lib/breadcrumbs";

/** Banner at the top of inner pages: eyebrow, title and breadcrumb straight on a full-width photo.
 *  No dark shade is drawn over the photo (client request); text shadows keep the copy readable. */
export function PageBanner({
  image,
  title,
  eyebrow,
  crumbs,
  titleAs: Title = "h2",
  focusClass = "object-[75%_center]",
  mobileContain = false,
  photo = false,
}: {
  image: string;
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  /** Heading level of the title. Matches the live page, where the banner title is not always the h1. */
  titleAs?: "h1" | "h2" | "p";
  /** Which part of a wide image shows on phones, where the banner is much narrower than the image. */
  focusClass?: string;
  /** Show the whole wide banner image on phones instead of cropping it. */
  mobileContain?: boolean;
  /** Kept for callers; no longer draws anything. */
  overlay?: boolean;
  /** A plain photo (not a designed banner): placed on the right, with a solid dark area for the
   *  text on the left and a soft fade between them, like the home hero. */
  photo?: boolean;
  /** Kept for callers; every banner is now without a shade. */
  plain?: boolean;
}) {
  if (photo)
    return (
      <section className="relative isolate overflow-hidden bg-[#0d1418] text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src={image}
            alt=""
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover object-[60%_center]"
          />
        </div>
        <div className="container-site flex min-h-[230px] flex-col justify-center py-12 md:min-h-[clamp(280px,19.8vw,380px)]">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-brand [text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)] md:text-[15px]">
              <span className="h-[2px] w-10 bg-brand md:w-12" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : (
            <span className="block h-[2px] w-10 bg-brand md:w-12" aria-hidden="true" />
          )}
          <Title className="mt-3 max-w-[22ch] font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.015em] [text-shadow:0_2px_14px_rgba(0,0,0,0.8),0_1px_3px_rgba(0,0,0,0.7)] md:text-[48px]">
            {title}
          </Title>
          <div className="[text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)]">
            <Breadcrumbs crumbs={crumbs} />
          </div>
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
          quality={85}
          className={mobileContain ? "-z-10 object-contain object-bottom md:object-cover md:object-right" : `-z-10 object-cover ${focusClass} md:object-right`}
        />
        <div className="container-site flex min-h-[230px] flex-col justify-center py-12 md:min-h-[clamp(280px,19.8vw,380px)]">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-heading text-[14px] font-semibold uppercase tracking-[0.08em] [text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)] md:text-[20px]">
              <span className="h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : (
            <span className="block h-[3px] w-10 bg-brand md:w-[56px]" aria-hidden="true" />
          )}
          <Title className={`mt-2 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.01em] md:text-[52px] [text-shadow:0_2px_14px_rgba(0,0,0,0.8),0_1px_3px_rgba(0,0,0,0.7)]`}>{title}</Title>
          <div className="[text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_0_12px_rgba(0,0,0,0.9)]">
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
                <Link href={c.path} className="text-white hover:text-brand">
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
