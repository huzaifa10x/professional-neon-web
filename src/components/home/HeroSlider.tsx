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
  let i = 0; // stagger index for .reveal items

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative isolate aspect-[11/5] overflow-hidden bg-white text-ink lg:aspect-auto lg:h-[clamp(500px,34vw,680px)]"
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
      {/* Backgrounds: the photos already carry a clean white left side, so no overlay. */}
      <div className="absolute inset-0 -z-10">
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
                sizes="100vw"
                quality={80}
                preload={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
                className="object-cover object-center lg:object-[22%_50%]"
              />
            </div>
          ) : null,
        )}
      </div>

      {/* Copy: kept inside the white left part of each banner. */}
      <div className="flex h-full items-center px-[4.5vw] pb-[3vw] lg:px-[6.5vw] lg:pb-2">
        <div key={textIndex} className="hero-copy max-w-[50%] lg:max-w-[min(40vw,640px)]" data-state={copyState}>
          <p
            className="reveal inline-flex items-center gap-[1vw] rounded-full border border-brand/70 bg-brand/12 px-[1.8vw] py-[0.6vw] text-[min(1.7vw,12px)] font-semibold uppercase leading-none tracking-[0.06em] text-gold-ink lg:gap-1.5 lg:px-3 lg:py-1.5 lg:text-[11px] lg:tracking-[0.1em] xl:text-xs"
            style={{ "--i": i++ } as React.CSSProperties}
          >
            <svg viewBox="0 0 24 24" className="size-[min(2vw,14px)] shrink-0 lg:size-3.5" fill="currentColor" aria-hidden="true">
              <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z" />
            </svg>
            {slide.eyebrow}
          </p>
          <p
            className="reveal mt-[1.4vw] text-balance font-heading text-[min(3.6vw,30px)] font-bold leading-[1.15] tracking-[-0.01em] text-ink lg:mt-4 lg:text-[clamp(26px,2.4vw,44px)]"
            style={{ "--i": i++ } as React.CSSProperties}
          >
            {slide.title[0]} {slide.title[1]}
          </p>
          <p
            className="reveal mt-[1vw] flex flex-wrap items-center gap-x-[1vw] text-[min(1.9vw,14px)] font-medium leading-snug text-ink-2 lg:mt-3 lg:gap-x-2 lg:text-[clamp(13px,1vw,16px)]"
            style={{ "--i": i++ } as React.CSSProperties}
          >
            {slide.tagline.map((t, idx) => (
              <Fragment key={t}>
                {idx > 0 && <span className="text-[#a67c00]" aria-hidden="true">•</span>}
                <span>{t}</span>
              </Fragment>
            ))}
          </p>

          <ul className="reveal mt-5 hidden flex-wrap gap-x-6 gap-y-3 lg:flex 2xl:mt-7 xl:gap-x-8" style={{ "--i": i++ } as React.CSSProperties}>
            {slide.stats.map((st) => (
              <li key={st.label} className="flex items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand/15 text-[#a67c00] xl:size-10">
                  <HeroFeatureIcon name={st.icon} className="size-[18px] xl:size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block font-heading text-lg font-bold text-ink xl:text-xl">{st.value}</span>
                  <span className="block text-xs text-muted xl:text-[13px]">{st.label}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="reveal mt-[1.8vw] flex items-center gap-3 lg:mt-5 2xl:mt-7" style={{ "--i": i++ } as React.CSSProperties}>
            <Link
              href={slide.cta.href}
              className="group inline-flex h-[min(6vw,44px)] items-center gap-[1vw] rounded-[min(0.8vw,6px)] bg-brand px-[min(2.8vw,22px)] font-heading text-[min(2.1vw,15px)] font-semibold text-ink shadow-sm transition-colors duration-300 hover:bg-brand-dark lg:h-11 lg:gap-2 lg:rounded-md lg:px-5 lg:text-[15px]"
            >
              <span>{slide.cta.label}</span>
              <svg
                viewBox="0 0 24 24"
                className="size-[min(2.6vw,18px)] transition-transform duration-300 group-hover:translate-x-1 lg:size-[18px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link
              href={slide.secondaryCta.href}
              className="hidden h-11 items-center rounded-md border border-[#cfd6dc] bg-white px-5 font-heading text-[15px] font-semibold text-ink transition-colors duration-300 hover:border-ink lg:inline-flex"
            >
              {slide.secondaryCta.label}
            </Link>
          </div>

          <div className="reveal mt-5 hidden border-t border-line pt-4 lg:block 2xl:mt-7 2xl:pt-5" style={{ "--i": i++ } as React.CSSProperties}>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 xl:gap-x-5 2xl:gap-x-6">
              {slide.features.map((f) => (
                <li key={f.label} className="flex items-center gap-1.5 text-[13px] font-medium text-ink-2 2xl:text-sm">
                  <HeroFeatureIcon name={f.icon} className="size-[18px] text-[#a67c00] 2xl:size-5" />
                  {f.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Controls: bottom-right, over the photo. */}
      <div className="absolute bottom-[1.2vw] right-[3vw] flex items-center gap-3 lg:bottom-5 lg:right-[3vw]">
        <div className="flex items-center" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, idx) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={idx === bgIndex}
              aria-label={`Slide ${idx + 1} of ${total}`}
              onClick={() => goTo(idx)}
              className="group grid h-[max(4.5vw,18px)] min-w-[max(4vw,16px)] place-items-center lg:h-6 lg:min-w-5"
            >
              <span
                className={`block h-1 rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.6)] transition-all duration-500 ${idx === bgIndex ? "w-[max(5vw,20px)] bg-brand lg:w-7" : "w-[max(2vw,8px)] bg-ink/30 group-hover:bg-ink/55 lg:w-2.5"}`}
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
      className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white/90 text-ink shadow-sm transition hover:border-brand hover:bg-brand"
    >
      <svg viewBox="0 0 16 16" className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
      </svg>
    </button>
  );
}
