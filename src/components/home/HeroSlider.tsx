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
  const framed = Boolean(heroSlides[bgIndex].framed);
  let i = 0; // stagger index for .reveal items

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative isolate h-[560px] overflow-hidden bg-ink text-white sm:h-[600px] lg:h-[clamp(560px,32.4vw,700px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 -z-20">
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
                quality={75}
                preload={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
                className={`object-cover object-[70%_center] ${s.framed ? "lg:object-center" : "lg:object-right"}`}
              />
            </div>
          ) : null,
        )}
      </div>

      {/* Dark fade so the copy stays readable over any banner. The Figma banner
          (framed) already has a dark side and gold frame, so on desktop it shows as is. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-opacity duration-700 bg-[linear-gradient(90deg,rgba(5,8,11,0.96)_0%,rgba(5,8,11,0.9)_30%,rgba(5,8,11,0.45)_58%,rgba(5,8,11,0.05)_80%)] max-lg:bg-[linear-gradient(180deg,rgba(5,8,11,0.55)_0%,rgba(5,8,11,0.88)_55%,rgba(5,8,11,0.95)_100%)] ${
          framed ? "lg:opacity-75 min-[1760px]:opacity-0" : ""
        }`}
      />
      <GoldFrame hidden={framed} />

      {/* Copy */}
      <div className="flex h-full items-center px-5 md:px-10 lg:pl-[10.2vw] lg:pr-10">
        <div key={textIndex} className="hero-copy max-w-[780px]" data-state={copyState}>
          <p className="reveal flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] md:text-[15px]" style={{ "--i": i++ } as React.CSSProperties}>
            <span className="h-px w-[35px] bg-brand" aria-hidden="true" />
            {slide.eyebrow}
          </p>
          <p className="mt-4 font-heading text-[34px] font-bold leading-[1.15] tracking-[-0.01em] sm:text-[44px] xl:text-[54px]">
            <span className="reveal block" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[0]}
            </span>
            <span className="reveal block text-brand" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[1]}
            </span>
          </p>
          <p className="reveal mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-bold text-white/85 md:text-[17px]" style={{ "--i": i++ } as React.CSSProperties}>
            {slide.tagline.map((t, idx) => (
              <Fragment key={t}>
                {idx > 0 && <span className="size-2 rounded-full bg-brand" aria-hidden="true" />}
                <span>{t}</span>
              </Fragment>
            ))}
          </p>
          <ul className="mt-8 hidden items-stretch sm:flex">
            {slide.features.map((f, idx) => (
              <li
                key={f.label}
                className="reveal flex w-[112px] flex-col items-center gap-2 border-brand text-center xl:w-[150px] [&:not(:first-child)]:border-l-2"
                style={{ "--i": i + idx * 0.6 } as React.CSSProperties}
              >
                <HeroFeatureIcon name={f.icon} className="size-10 text-white" />
                <span className="text-[13px] leading-tight text-white/90 xl:text-[14px]">{f.label}</span>
              </li>
            ))}
          </ul>
          <Link
            href={slide.cta.href}
            className="reveal mt-9 inline-flex h-[54px] items-center gap-6 rounded-full border-[3px] border-brand pl-6 pr-5 font-heading text-[19px] font-bold text-brand transition-colors hover:bg-brand hover:text-ink md:h-[59px] md:text-[23px]"
            style={{ "--i": i + 4 } as React.CSSProperties}
          >
            {slide.cta.label}
            <svg viewBox="0 0 27 27" className="size-[27px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.6 13.5h15.8M14.6 6.8l6.8 6.7-6.8 6.8" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-5 flex items-center justify-between gap-4 px-5 md:px-10 lg:pl-[10.2vw] lg:pr-[4vw]">
        <div className="flex flex-wrap items-center" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, idx) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={idx === bgIndex}
              aria-label={`Slide ${idx + 1} of ${total}`}
              onClick={() => goTo(idx)}
              className="group grid h-6 min-w-6 place-items-center"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${
                  idx === bgIndex ? "w-8 bg-brand" : "w-3 bg-white/40 group-hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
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
      className="grid size-11 place-items-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur transition hover:border-brand hover:bg-brand hover:text-ink"
    >
      <svg viewBox="0 0 16 16" className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
      </svg>
    </button>
  );
}

/** Gold sweeps framing the banner, as in the design. */
function GoldFrame({ hidden }: { hidden: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 hidden h-full w-full transition-opacity duration-700 lg:block ${hidden ? "opacity-0" : ""}`}
      viewBox="0 0 1920 621"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="hero-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde58a" />
          <stop offset="0.45" stopColor="#fcc404" />
          <stop offset="1" stopColor="#8a6400" />
        </linearGradient>
      </defs>
      <path d="M0 0H190C110 30 40 95 0 175Z" fill="url(#hero-gold)" opacity="0.95" />
      <path d="M0 470C35 545 95 598 170 621H0Z" fill="url(#hero-gold)" opacity="0.9" />
      <path d="M1700 0H1920V150C1880 75 1800 20 1700 0Z" fill="url(#hero-gold)" opacity="0.9" />
    </svg>
  );
}
