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
  const framed = Boolean(heroSlides[bgIndex].framed);
  let i = 0; // stagger index for .reveal items

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative isolate aspect-[11/5] overflow-hidden bg-ink text-white lg:aspect-auto lg:h-[clamp(560px,32.4vw,700px)]"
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
                className={`object-cover object-center ${s.framed ? "" : "lg:object-right"}`}
              />
            </div>
          ) : null,
        )}
      </div>

      {/* Dark fade so the copy stays readable over any banner. The Figma banner
          (framed) already has a dark side and gold frame, so on desktop it shows as is. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-opacity duration-700 bg-[linear-gradient(90deg,rgba(5,8,11,0.96)_0%,rgba(5,8,11,0.9)_30%,rgba(5,8,11,0.45)_58%,rgba(5,8,11,0.05)_80%)] max-lg:bg-[linear-gradient(90deg,rgba(5,8,11,0.95)_0%,rgba(5,8,11,0.9)_38%,rgba(5,8,11,0.55)_56%,rgba(5,8,11,0)_78%)] ${framed ? "lg:opacity-75 min-[1760px]:opacity-0" : ""
          }`}
      />

      {/* Copy */}
      <div className="flex h-full items-center px-[4.5vw] lg:pl-[10.2vw] lg:pr-10">
        <div key={textIndex} className="hero-copy max-w-[54%] lg:max-w-[780px]" data-state={copyState}>
          <p className="reveal flex items-center gap-[1.4vw] text-[min(1.9vw,15px)] font-semibold uppercase leading-[1.25] tracking-[0.06em] lg:gap-3 lg:text-[15px] lg:tracking-[0.12em]" style={{ "--i": i++ } as React.CSSProperties}>
            <span className="h-px w-[min(5vw,35px)] shrink-0 bg-brand lg:w-[35px]" aria-hidden="true" />
            {slide.eyebrow}
          </p>
          <p className="mt-[1.2vw] font-heading text-[min(3.8vw,44px)] font-bold leading-[1.15] tracking-[-0.01em] lg:mt-4 lg:text-[44px] xl:text-[54px]">
            <span className="reveal block" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[0]}
            </span>
            <span className="reveal block text-brand" style={{ "--i": i++ } as React.CSSProperties}>
              {slide.title[1]}
            </span>
          </p>
          <p className="reveal mt-[1.4vw] flex flex-wrap items-center gap-x-[1.2vw] gap-y-[0.3vw] text-[min(2.1vw,14px)] font-bold leading-snug text-white/85 lg:mt-5 lg:gap-x-3 lg:gap-y-1 lg:text-sm" style={{ "--i": i++ } as React.CSSProperties}>
            {slide.tagline.map((t, idx) => (
              <Fragment key={t}>
                {idx > 0 && <span className="size-[min(1.1vw,8px)] rounded-full bg-brand lg:size-2" aria-hidden="true" />}
                <span>{t}</span>
              </Fragment>
            ))}
          </p>
          <ul className="mt-8 hidden items-center lg:flex">
            {slide.features.map((f, idx) => (
              <li
                key={f.label}
                className="reveal flex min-w-[116px] flex-col items-center gap-2.5 border-brand px-4 text-center xl:min-w-[144px] xl:px-6 [&:not(:first-child)]:border-l"
                style={{ "--i": i + idx * 0.6 } as React.CSSProperties}
              >
                <HeroFeatureIcon
                  name={f.icon}
                  className="size-8 text-white/95 transition-transform duration-300 hover:-translate-y-0.5 xl:size-9"
                />
                <span className="text-xs font-medium tracking-wide text-white/85 xl:text-[13px]">
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href={slide.cta.href}
            className="reveal group mt-[2vw] inline-flex h-[min(6vw,48px)] items-center gap-[1.2vw] rounded-full border border-brand/80 px-[min(3vw,24px)] font-heading text-[min(2.4vw,16px)] font-medium tracking-wide text-brand transition-all duration-300 hover:border-brand hover:bg-brand hover:text-ink lg:mt-9 lg:h-13 lg:gap-3 lg:px-7 lg:text-lg"
            style={{ "--i": i + 4 } as React.CSSProperties}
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
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-[1.2vw] flex items-center justify-end gap-4 px-[3vw] lg:bottom-5 lg:justify-between lg:pl-[10.2vw] lg:pr-[4vw]">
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
                className={`block h-1 rounded-full transition-all duration-500 ${idx === bgIndex ? "w-[max(5vw,20px)] bg-brand lg:w-8" : "w-[max(2vw,8px)] bg-white/50 group-hover:bg-white/70 lg:w-3"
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
      className="grid size-11 place-items-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur transition hover:border-brand hover:bg-brand hover:text-ink"
    >
      <svg viewBox="0 0 16 16" className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
      </svg>
    </button>
  );
}
