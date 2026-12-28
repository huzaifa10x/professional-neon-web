"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ---------- YouTube facade: no third-party JS until the visitor presses play ---------- */
export function VideoFacade({ youtubeId, label, title, poster }: { youtubeId: string; label: string; title: string; poster?: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={`${label} – ${title}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group glow-card absolute inset-0 size-full text-left"
    >
      <span className="sr-only">Play video: </span>
      {poster && (
        // The poster artwork already shows the title; badge and play button sit on top.
        <>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 572px, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
          <span className="sr-only">
            {label} – {title}
          </span>
          <Image src="/images/home/pn-badge.webp" alt="" width={52} height={52} className="absolute right-3 top-3 size-10 rounded-full md:size-[52px]" />
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-white shadow-lg ring-1 ring-white/20 transition-transform group-hover:scale-110 md:size-16">
            <svg viewBox="0 0 24 24" className="size-6 translate-x-0.5" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          </span>
        </>
      )}
      {!poster && (
        <>
      <span aria-hidden="true" className="absolute -right-10 -top-10 size-56 rounded-full bg-brand/25 blur-[64px]" />
      <span className="absolute left-5 top-5">
        <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/60">{label}</span>
        <span className="block font-display text-[15px] font-semibold text-white">{title}</span>
      </span>
      <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand shadow-[0_10px_15px_-3px_rgba(0,0,0,0.25)] transition-transform group-hover:scale-110">
        <Image src="/images/icons/play.svg" alt="" width={24} height={24} className="translate-x-0.5" />
      </span>
        </>
      )}
    </button>
  );
}

/* ---------- Count-up number that starts when scrolled into view ---------- */
export function CountUp({
  value,
  always = false,
  plain = false,
}: {
  value: number;
  /** Always count from 0 when scrolled into view, also when already on screen at load or when the
   *  system asks for reduced motion (only the digits change; nothing moves). */
  always?: boolean;
  /** No thousands separator (1000, not 1,000). */
  plain?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!always) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: keep the final value
    }
    setDisplay(0);
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, always]);

  // Fixed width in digits, so the row does not shift while counting.
  return (
    <span ref={ref} className="tabular-nums">
      {plain ? String(display) : display.toLocaleString("en-US")}
    </span>
  );
}

/* ---------- Text that is clamped until "Read More" is pressed. Full text stays in the HTML. ---------- */
export function Expandable({
  children,
  collapsedHeight,
  buttonClassName,
  moreLabel = "Read More",
  lessLabel = "Show Less",
  showArrow = true,
}: {
  children: React.ReactNode;
  collapsedHeight: number;
  buttonClassName?: string;
  moreLabel?: string;
  lessLabel?: string;
  showArrow?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [fullHeight, setFullHeight] = useState<number | null>(null);
  const inner = useRef<HTMLDivElement>(null);
  const overflowing = fullHeight === null || fullHeight > collapsedHeight + 4;

  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const check = () => setFullHeight(el.scrollHeight);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [collapsedHeight]);

  return (
    <div>
      <div
        className="relative overflow-hidden transition-[max-height] duration-500 ease-out"
        style={{ maxHeight: open || !overflowing ? (fullHeight ?? 2000) + 8 : collapsedHeight }}
      >
        <div ref={inner}>{children}</div>
        {!open && overflowing && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
        )}
      </div>
      {overflowing && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={buttonClassName ?? "mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-ink hover:text-brand-dark"}
        >
          {open ? lessLabel : moreLabel}
          {showArrow && (
            <Image
              src="/images/icons/arrow-right.svg"
              alt=""
              width={16}
              height={16}
              className={`transition-transform ${open ? "-rotate-90" : ""}`}
            />
          )}
        </button>
      )}
    </div>
  );
}

/* ---------- FAQ accordion: answers are always rendered so search engines can read them ---------- */
export function FaqAccordion({
  items,
  questionAs: Q = "h3",
}: {
  items: { question: string; answer: React.ReactNode }[];
  /** Heading level of each question; "div" where the live page has no heading there. */
  questionAs?: "h3" | "div";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-b border-white/10">
      {items.map((item, idx) => {
        const open = openIndex === idx;
        const id = `faq-${idx}`;
        return (
          <div key={item.question}>
            <Q>
              <button
                type="button"
                id={`${id}-q`}
                aria-expanded={open}
                aria-controls={`${id}-a`}
                onClick={() => setOpenIndex(open ? null : idx)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className={`font-heading text-[16px] font-bold leading-[22px] transition-colors ${open ? "text-brand" : "text-white"}`}>
                  {item.question}
                </span>
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    open ? "rotate-45 border-brand bg-brand" : "border-white/25"
                  }`}
                >
                  <Image src={open ? "/images/icons/faq-close.svg" : "/images/icons/faq-plus.svg"} alt="" width={16} height={16} />
                </span>
              </button>
            </Q>
            <div
              id={`${id}-a`}
              role="region"
              aria-labelledby={`${id}-q`}
              className={`grid transition-[grid-template-rows] duration-400 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="space-y-4 pb-6 text-[14.5px] leading-[24.6px] text-white/70">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Horizontal review carousel with snap scrolling ---------- */
export function ReviewTrack({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 380) + 24), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:px-0"
      >
        {children}
      </ul>
      <div className="mt-6 flex justify-center gap-2">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => scroll(dir)}
            aria-label={dir === -1 ? "Previous reviews" : "Next reviews"}
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:bg-brand"
          >
            <svg viewBox="0 0 16 16" className={`size-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
