"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/content/home";
import { HeroFeatureIcon } from "@/components/icons";

const AUTOPLAY_MS = 7000;
/** Outgoing copy fades out first… */
const TEXT_OUT_MS = 350;
/** …then the background cross-fades, and the new copy starts this long after it. */
const TEXT_IN_DELAY_MS = 700;

/** "static" = first slide on page load: shown at once so it never delays the first paint. */
type CopyState = "static" | "visible" | "leaving" | "hidden";

export function HeroSlider() {
  const total = heroSlides.length;
  const [bgIndex, setBgIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [copyState, setCopyState] = useState<CopyState>("static");
  // Only mount background images that are showing or about to show, so the
  // first paint downloads a single banner.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const bgRef = useRef(0);
  const touchX = useRef(0);

  const mount = useCallback((...indexes: number[]) => {
    setMounted((prev) => {
      if (indexes.every((i) => prev.has(i))) return prev;
      const next = new Set(prev);
      indexes.forEach((i) => next.add(i));
      return next;
    });
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const next = (target + total) % total;
      if (busy.current || next === bgRef.current) return;
      busy.current = true;
      mount(next, (next + 1) % total);

      // 1. fade the current copy out
      setCopyState("leaving");
      timers.current.push(
        window.setTimeout(() => {
          // 2. swap the background (CSS cross-fade + zoom)
          bgRef.current = next;
          setBgIndex(next);
          setCopyState("hidden");
          timers.current.push(
            window.setTimeout(() => {
              // 3. bring the new copy in, staggered line by line
              setTextIndex(next);
              setCopyState("visible");
              busy.current = false;
            }, TEXT_IN_DELAY_MS),
          );
        }, TEXT_OUT_MS),
      );
    },
    [mount, total],
  );

  // Warm up the second banner once the page has settled.
  useEffect(() => {
    const id = window.setTimeout(() => mount(1), 2500);
    const pending = timers.current;
    return () => {
      window.clearTimeout(id);
      pending.forEach(window.clearTimeout);
    };
  }, [mount]);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") goTo(bgRef.current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, goTo]);

  const slide = heroSlides[textIndex].theme;
  // Slides with a stats row have more to fit, so their spacing is a little tighter.
  const dense = Boolean(slide.stats);
  let i = 0; // stagger index for .reveal items

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative isolate aspect-[11/5] overflow-hidden border-b border-line bg-white text-ink lg:aspect-auto lg:h-[clamp(560px,32.4vw,700px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) goTo(bgRef.current + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Photo panel on the right: gold diagonal edge, then the photo. The rest of the banner
          is a plain white surface, so the copy needs no overlay. */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-20 w-[46%] lg:w-[44%]">
        <div className="absolute inset-0 bg-brand [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#fff3c4,#fcc404)] opacity-70 [clip-path:polygon(17%_0,100%_0,100%_100%,3.5%_100%)]" />
      </div>
      <div className="absolute inset-y-0 right-0 -z-10 w-[46%] overflow-hidden [clip-path:polygon(20%_0,100%_0,100%_100%,7%_100%)] lg:w-[44%]">
        {heroSlides.map((s, idx) =>
          mounted.has(idx) ? (
            <div
              key={s.image}
              className="hero-bg absolute inset-0"
              data-active={idx === bgIndex}
              aria-hidden={idx !== bgIndex}
            >
              <Image
                src={s.image}
                alt={idx === bgIndex ? s.alt : ""}
                fill
                sizes="(min-width: 1024px) 44vw, 46vw"
                quality={75}
                preload={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
                className="object-cover"
                style={{ objectPosition: s.focus }}
              />
            </div>
          ) : null,
        )}
      </div>

      {/* Copy */}
      <div className="flex h-full items-center px-[4.5vw] lg:px-[max(24px,calc((100vw-1200px)/2))]">
        <div key={textIndex} className="hero-copy max-w-[51%] lg:max-w-[min(54%,700px)]" data-state={copyState}>
          <p className="reveal flex items-center gap-[1.4vw] text-[min(1.9vw,15px)] font-semibold uppercase leading-[1.25] tracking-[0.06em] text-gold-ink lg:gap-3 lg:text-[13px] lg:tracking-[0.12em] xl:text-sm" style={{ "--i": i++ } as React.CSSProperties}>
            <span className="h-px w-[min(5vw,35px)] shrink-0 bg-brand lg:w-[35px]" aria-hidden="true" />
            {slide.eyebrow}
          </p>
          <p className="mt-[1.2vw] font-heading text-[min(3.6vw,40px)] font-bold leading-[1.15] tracking-[-0.01em] text-ink lg:mt-4 lg:text-[clamp(32px,2.9vw,44px)]">
            <span className="reveal block" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[0]}
            </span>
            <span className="reveal block text-[#a67c00]" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[1]}
            </span>
          </p>
          <p className={`reveal mt-[1.4vw] flex flex-wrap items-center gap-x-[1.2vw] gap-y-[0.3vw] text-[min(2.1vw,14px)] font-semibold leading-snug text-ink-2 ${dense ? "lg:mt-3.5" : "lg:mt-5"} lg:gap-x-3 lg:gap-y-1 lg:text-sm`} style={{ "--i": i++ } as React.CSSProperties}>
            {slide.tagline.map((t, idx) => (
              <Fragment key={t}>
                {idx > 0 && <span className="size-[min(1.1vw,8px)] rounded-full bg-brand lg:size-2" aria-hidden="true" />}
                <span>{t}</span>
              </Fragment>
            ))}
          </p>
          {slide.stats && (
            <ul className="mt-5 hidden items-center gap-7 lg:flex xl:gap-9">
              {slide.stats.map((st, idx) => (
                <li
                  key={st.label}
                  className="reveal flex items-center gap-2.5"
                  style={{ "--i": i + idx * 0.4 } as React.CSSProperties}
                >
                  <HeroFeatureIcon name={st.icon} className="size-8 shrink-0 text-gold-ink" />
                  <span className="leading-tight">
                    <span className="block font-heading text-[19px] font-bold text-ink xl:text-[21px]">{st.value}</span>
                    <span className="block text-[12px] text-muted">{st.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <ul className={`hidden items-center lg:flex ${dense ? "mt-5" : "mt-8"}`}>
            {slide.features.map((f, idx) => (
              <li
                key={f.label}
                className="reveal flex min-w-[96px] flex-col items-center gap-2.5 border-brand px-3 text-center first:pl-0 xl:min-w-[118px] xl:px-4 [&:not(:first-child)]:border-l"
                style={{ "--i": i + idx * 0.6 } as React.CSSProperties}
              >
                <HeroFeatureIcon
                  name={f.icon}
                  className="size-8 text-ink transition-transform duration-300 hover:-translate-y-0.5 xl:size-9"
                />
                <span className="text-xs font-medium tracking-wide text-ink-2 xl:text-[13px]">
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
          <div className={`reveal mt-[2vw] flex items-center gap-3 ${dense ? "lg:mt-6" : "lg:mt-8"}`} style={{ "--i": i + 4 } as React.CSSProperties}>
            <Link
              href={slide.cta.href}
              className="group inline-flex h-[min(6vw,48px)] items-center gap-[1.2vw] rounded-full bg-brand px-[min(3vw,24px)] font-heading text-[min(2.4vw,16px)] font-semibold tracking-wide text-ink shadow-[0_10px_24px_-12px_rgba(224,174,0,0.9)] transition-all duration-300 hover:bg-brand-dark lg:h-13 lg:gap-3 lg:px-7 lg:text-[17px]"
            >
              <span>{slide.cta.label}</span>
              <svg
                viewBox="0 0 24 24"
                className="size-[min(3vw,20px)] transition-transform duration-300 group-hover:translate-x-1 lg:size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            {slide.secondaryCta && (
              <Link
                href={slide.secondaryCta.href}
                className="hidden h-13 items-center rounded-full border border-ink/20 bg-white px-7 font-heading text-[17px] font-semibold tracking-wide text-ink transition-colors duration-300 hover:border-ink lg:inline-flex"
              >
                {slide.secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-[1.2vw] flex items-center justify-end gap-4 px-[3vw] lg:bottom-5 lg:justify-between lg:px-[max(24px,calc((100vw-1200px)/2))]">
        <div className="flex flex-wrap items-center" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, idx) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={idx === bgIndex}
              aria-label={`Slide ${idx + 1} of ${total}`}
              onClick={() => goTo(idx)}
              className="group grid h-[max(4.5vw,18px)] min-w-[max(4.5vw,18px)] place-items-center lg:h-6 lg:min-w-6"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${idx === bgIndex ? "w-[max(5vw,20px)] bg-brand lg:w-8" : "w-[max(2vw,8px)] bg-white/85 shadow-sm group-hover:bg-white lg:w-3 lg:bg-ink/20 lg:shadow-none lg:group-hover:bg-ink/40"
                  }`}
              />
            </button>
          ))}
        </div>
        <div className="hidden gap-2 lg:flex">
          <ArrowButton direction="prev" onClick={() => goTo(bgRef.current - 1)} />
          <ArrowButton direction="next" onClick={() => goTo(bgRef.current + 1)} />
        </div>
      </div>
    </section>
  );
}

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_6px_16px_-8px_rgba(13,23,29,0.45)] transition hover:border-brand hover:bg-brand"
    >
      <svg viewBox="0 0 16 16" className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
      </svg>
    </button>
  );
}
