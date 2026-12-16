"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { clientLogos, heroSlides, type HeroTheme } from "@/content/hero";

const AUTOPLAY_MS = 7000;
/** Outgoing copy fades out first… */
const TEXT_OUT_MS = 350;
/** …then the background cross-fades, and the new copy starts this long after it. */
const TEXT_IN_DELAY_MS = 700;

/** Colours for the copy on a dark or a white banner. */
const TONES = {
  light: {
    fade: "255,255,255",
    badge: "border-brand/70 bg-brand/12 text-gold-ink",
    title: "text-ink",
    accent: "text-[#c0920a]",
    tagline: "text-ink-2",
    dot: "text-[#a67c00]",
    secondary: "border-[#cfd6dc] bg-white text-ink hover:border-ink",
    icon: "text-[#a67c00]",
    value: "text-ink",
    plainValue: "text-[#a67c00]",
    label: "text-muted",
    rule: "border-line",
    card: "border-line bg-white/85 text-ink-2 shadow-[0_1px_2px_rgba(13,23,29,0.05)]",
    inline: "text-ink-2",
    inlineIcon: "text-ink-2",
  },
  dark: {
    fade: "13,20,24",
    badge: "border-brand/60 bg-brand/15 text-brand",
    title: "text-white",
    accent: "text-brand",
    tagline: "text-white/85",
    dot: "text-brand",
    secondary:
      "border-white/45 bg-white/5 text-white hover:border-white hover:bg-white/10",
    icon: "text-brand",
    value: "text-white",
    plainValue: "text-brand",
    label: "text-white/70",
    rule: "border-white/15",
    card: "border-white/15 bg-white/[0.06] text-white/90",
    inline: "text-white/85",
    inlineIcon: "text-brand",
  },
} as const;
type Tone = (typeof TONES)[keyof typeof TONES];

/** Solid to just past the copy's right edge (--edge), then a short fade, so it stops before the photo's subject. */
const fade = (rgb: string) =>
  `linear-gradient(90deg, rgb(${rgb}) 0%, rgb(${rgb}) calc(var(--edge) + 1%), rgba(${rgb},0.85) calc(var(--edge) + 4%), rgba(${rgb},0) calc(var(--edge) + 10%))`;

/** Blend on the left edge of a cropped photo (lg, slides with photoAt). A slanted blend
 *  (angle < 90) follows a curved edge baked into the banner. */
const edgeFade = (
  rgb: string,
  blend?: { angle: number; solid: string; clear: string },
) =>
  blend
    ? `linear-gradient(${blend.angle}deg, rgb(${rgb}) 0%, rgb(${rgb}) ${blend.solid}, rgba(${rgb},0) ${blend.clear})`
    : `linear-gradient(90deg, rgb(${rgb}) 0%, rgba(${rgb},0.8) 40px, rgba(${rgb},0) 110px)`;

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
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") goTo(bgRef.current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, goTo]);

  const slide = heroSlides[textIndex].theme;
  const tone: Tone = heroSlides[textIndex].dark ? TONES.dark : TONES.light;
  let i = 0; // stagger index for .reveal items

  const strip = slide.clients;
  const stripHidden = copyState === "leaving" || copyState === "hidden";

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Featured work"
        className="relative isolate aspect-[11/5] overflow-hidden bg-white text-ink lg:aspect-auto lg:h-[max(500px,calc(100vw/3))]"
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
        {/* Backgrounds: each photo with its own fade (white or dark) behind the copy. */}
        <div className="absolute inset-0 -z-10">
          {heroSlides.map((s, idx) =>
            mounted.has(idx) ? (
              <div
                key={s.image}
                className="hero-bg absolute inset-0 [--edge:calc(4.5vw+52%)] lg:[--edge:calc(6.5vw+min(42vw,680px))] lg:[--photo-left:calc(7.5vw+min(42vw,580px))]"
                data-active={idx === bgIndex}
                aria-hidden={idx !== bgIndex}
                style={
                  s.photoAt
                    ? ({
                        "--at": s.photoAt,
                        "--iw": `calc(${s.ratio ?? 3} * max(500px, 100vw / 3))`,
                        "--ratio": s.ratio ?? 3,
                        backgroundColor: `rgb(${s.dark ? TONES.dark.fade : TONES.light.fade})`,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                {/* With photoAt, on lg the photo layer starts right after the (narrower) copy, and the
                    banner is scaled up when needed so only its photo part (from --at) fills the layer:
                    no empty band between the text and the picture, and the baked-in white side never shows. */}
                <div
                  className={`absolute inset-0 ${s.photoAt ? "overflow-hidden lg:left-[var(--photo-left)]" : ""}`}
                >
                  <div
                    className={`absolute inset-0 ${
                      s.photoAt
                        ? "lg:inset-auto lg:top-1/2 lg:right-0 lg:aspect-[var(--ratio)] lg:w-[max(var(--iw),calc(100%/(1-var(--at))))] lg:-translate-y-1/2"
                        : ""
                    }`}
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
                      className="object-cover object-left lg:object-right"
                    />
                  </div>
                  {s.photoAt ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 hidden lg:block"
                      style={{
                        background: edgeFade(
                          s.dark ? TONES.dark.fade : TONES.light.fade,
                          s.blend,
                        ),
                      }}
                    />
                  ) : null}
                </div>
                {/* Fade behind the copy (white or dark), so text never sits on the photo. --edge is the copy's right edge. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${s.photoAt ? "lg:hidden" : ""}`}
                  style={{
                    background: fade(
                      s.dark ? TONES.dark.fade : TONES.light.fade,
                    ),
                  }}
                />
              </div>
            ) : null,
          )}
        </div>

        {/* Copy: kept inside the white fade on the left of each banner. */}
        <div className="flex h-full items-center px-[4.5vw] pb-[3vw] lg:px-[6.5vw] lg:pb-2">
          <div
            key={textIndex}
            className={`hero-copy max-w-[52%] ${heroSlides[textIndex].photoAt ? "lg:max-w-[min(42vw,580px)]" : "lg:max-w-[min(42vw,680px)]"}`}
            data-state={copyState}
          >
            <p
              className={`reveal inline-flex items-center gap-[1vw] rounded-full border px-[1.8vw] py-[0.6vw] text-[min(1.6vw,12px)] font-semibold uppercase leading-none tracking-[0.05em] ${tone.badge} lg:gap-1.5 lg:px-3 lg:py-1.5 lg:text-[11px] lg:tracking-[0.08em] xl:text-xs`}
              style={{ "--i": i++ } as React.CSSProperties}
            >
              <BadgeIcon name={slide.badge.icon} />
              {slide.badge.text}
            </p>
            <p
              className={`mt-[1.2vw] font-heading text-[min(3.5vw,30px)] font-bold leading-[1.15] tracking-[-0.01em] ${tone.title} lg:mt-3.5 lg:text-[clamp(26px,2.4vw,44px)]`}
            >
              <span
                className="reveal block"
                style={{ "--i": i++ } as React.CSSProperties}
              >
                {slide.title[0]}
              </span>
              <span
                className={`reveal block ${slide.accent ? tone.accent : ""}`}
                style={{ "--i": i++ } as React.CSSProperties}
              >
                {slide.title[1]}
              </span>
            </p>
            <p
              className={`reveal mt-[1vw] flex flex-wrap items-center gap-x-[1vw] text-[min(1.9vw,14px)] font-medium leading-snug ${tone.tagline} lg:mt-3 lg:gap-x-2 lg:text-[clamp(13px,1vw,16px)]`}
              style={{ "--i": i++ } as React.CSSProperties}
            >
              {slide.tagline.map((t, idx) => (
                <Fragment key={t}>
                  {idx > 0 && (
                    <span className={tone.dot} aria-hidden="true">
                      •
                    </span>
                  )}
                  <span>{t}</span>
                </Fragment>
              ))}
            </p>

            <Stats
              theme={slide}
              tone={tone}
              style={{ "--i": i++ } as React.CSSProperties}
            />

            <div
              className="reveal mt-[1.8vw] flex items-center gap-3 lg:mt-5"
              style={{ "--i": i++ } as React.CSSProperties}
            >
              <Link
                href={slide.cta.href}
                className="group inline-flex h-[min(6vw,44px)] items-center gap-[1vw] rounded-[min(0.8vw,6px)] bg-brand px-[min(2.8vw,22px)] font-heading text-[min(2.1vw,15px)] font-semibold text-ink shadow-sm transition-colors duration-300 hover:bg-brand-dark whitespace-nowrap lg:h-11 lg:gap-2 lg:rounded-md lg:px-3.5 lg:text-[13px] xl:px-5 xl:text-[15px]"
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
                className={`hidden h-11 items-center whitespace-nowrap rounded-md border px-3.5 font-heading text-[13px] font-semibold transition-colors duration-300 xl:px-5 xl:text-[15px] lg:inline-flex ${tone.secondary}`}
              >
                {slide.secondaryCta.label}
              </Link>
            </div>

            <Features
              theme={slide}
              tone={tone}
              style={{ "--i": i++ } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Controls: bottom-right, over the photo. */}
        <div className="absolute bottom-[1.2vw] right-[3vw] flex items-center gap-3 lg:bottom-5 lg:right-[3vw]">
          <div
            className="flex items-center"
            role="tablist"
            aria-label="Choose slide"
          >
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
            <ArrowButton
              direction="prev"
              onClick={() => goTo(bgRef.current - 1)}
            />
            <ArrowButton
              direction="next"
              onClick={() => goTo(bgRef.current + 1)}
            />
          </div>
        </div>
      </section>

      {/* Client logos for the banner on show. */}
      <div
        className={`border-b border-line bg-white transition-opacity duration-300 ${stripHidden ? "opacity-0" : "opacity-100"}`}
        aria-live="off"
      >
        {strip.style === "venues" ? (
          <div className="flex h-[112px] items-center justify-center overflow-hidden border-y border-brand/40 bg-[#fdf7e1] px-[4.5vw] py-2 sm:h-[100px] lg:h-[80px] xl:h-[68px]">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:gap-x-10">
              <p className="w-full text-center font-heading text-xs font-bold uppercase tracking-[0.06em] text-ink lg:w-auto lg:text-sm">
                {strip.caption}
              </p>
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:gap-x-8">
                {strip.logos.map((key) => (
                  <li
                    key={key}
                    className="flex items-center gap-2 text-xs font-medium text-ink-2 lg:text-sm"
                  >
                    <Image
                      src={`/images/hero/logos/mark-${key}.webp`}
                      alt=""
                      width={64}
                      height={64}
                      className="h-4 w-auto lg:h-6"
                    />
                    {clientLogos[key].name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex h-[112px] flex-col items-center justify-center gap-2 overflow-hidden px-[4.5vw] py-2 sm:h-[100px] lg:h-[80px] xl:h-[68px] xl:flex-row xl:gap-8">
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.08em] text-muted sm:text-[11px] lg:text-xs xl:shrink-0 xl:whitespace-nowrap">
              {strip.caption}
            </p>
            <ul className="flex max-w-[1240px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 lg:flex-nowrap lg:gap-x-8">
              {strip.logos.map((key) => (
                <li
                  key={key}
                  className="flex h-6 w-[64px] items-center justify-center sm:w-[84px] lg:h-8 lg:w-[104px] 2xl:w-[120px]"
                >
                  <Image
                    src={`/images/hero/logos/${key}.webp`}
                    alt={clientLogos[key].name}
                    width={clientLogos[key].width}
                    height={96}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

/** Artwork from /public/images/hero/icons, drawn in the current text colour. */
function HeroIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const url = `url(/images/hero/icons/${name}.webp)`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

function BadgeIcon({ name }: { name: HeroTheme["badge"]["icon"] }) {
  const cls = "size-[min(2vw,14px)] shrink-0 lg:size-3.5";
  if (name === "star")
    return (
      <svg
        viewBox="0 0 24 24"
        className={cls}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z" />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 24 24"
      className={cls}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "trophy" ? (
        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
      ) : (
        <>
          <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5 7.5-9.5V6L12 3Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
    </svg>
  );
}

function Stats({
  theme,
  tone,
  style,
}: {
  theme: HeroTheme;
  tone: Tone;
  style: React.CSSProperties;
}) {
  if (theme.statsStyle === "plain")
    return (
      <ul className="reveal mt-5 hidden items-stretch lg:flex" style={style}>
        {theme.stats.map((st) => (
          <li
            key={st.label}
            className={`${tone.rule} px-6 leading-tight first:pl-0 [&:not(:first-child)]:border-l`}
          >
            <span
              className={`block font-heading text-xl font-bold ${tone.plainValue} xl:text-[22px]`}
            >
              {st.value}
            </span>
            <span
              className={`mt-0.5 block text-xs ${tone.label} xl:text-[13px]`}
            >
              {st.label}
            </span>
          </li>
        ))}
      </ul>
    );
  const details = theme.statsStyle === "details";
  return (
    <ul
      className={`reveal mt-5 hidden flex-wrap gap-y-3 lg:flex ${details ? "gap-x-4 xl:gap-x-5" : "gap-x-6 xl:gap-x-8"}`}
      style={style}
    >
      {theme.stats.map((st) => (
        <li
          key={st.label}
          className={`flex items-center ${details ? "gap-2" : "gap-2.5"}`}
        >
          {st.icon && (
            <HeroIcon
              name={st.icon}
              className={`${tone.icon} ${details ? "size-5 xl:size-6" : "size-8 xl:size-9"}`}
            />
          )}
          <span className="leading-tight">
            <span
              className={`block font-heading font-bold ${tone.value} ${details ? "text-xs xl:text-[13px]" : "text-lg xl:text-xl"}`}
            >
              {st.value}
            </span>
            <span
              className={`block ${tone.label} ${details ? "text-[11px]" : "text-xs xl:text-[13px]"}`}
            >
              {st.label}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Features({
  theme,
  tone,
  style,
}: {
  theme: HeroTheme;
  tone: Tone;
  style: React.CSSProperties;
}) {
  if (theme.featuresStyle === "cards")
    return (
      <ul className="reveal mt-5 hidden gap-2.5 lg:flex xl:gap-3" style={style}>
        {theme.features.map((f) => (
          <li
            key={f.label}
            className={`flex h-[76px] w-[92px] flex-col items-center justify-center gap-1.5 rounded-lg border px-1.5 text-center text-[11px] font-medium leading-tight xl:h-[84px] xl:w-[104px] xl:text-xs ${tone.card}`}
          >
            <HeroIcon
              name={f.icon}
              className={`size-6 xl:size-7 ${tone.icon}`}
            />
            {f.label}
          </li>
        ))}
      </ul>
    );
  return (
    <div
      className={`reveal mt-5 hidden border-t pt-4 lg:block ${tone.rule}`}
      style={style}
    >
      <ul className="flex flex-wrap gap-x-4 gap-y-2 xl:gap-x-5 2xl:gap-x-6">
        {theme.features.map((f) => (
          <li
            key={f.label}
            className={`flex items-center gap-1.5 text-[10px] font-medium 2xl:text-sm ${tone.inline}`}
          >
            <HeroIcon
              name={f.icon}
              className={`size-[18px] 2xl:size-5 ${tone.inlineIcon}`}
            />
            {f.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white/90 text-ink shadow-sm transition hover:border-brand hover:bg-brand"
    >
      <svg
        viewBox="0 0 16 16"
        className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
      </svg>
    </button>
  );
}
