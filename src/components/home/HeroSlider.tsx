"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/icons";
import { clientLogos, heroSlides, type HeroTheme } from "@/content/hero";
import { contact } from "@/lib/site";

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
type Tone = Record<keyof (typeof TONES)["light"], string>;

/** "fill" slides (client banner design): the photo spans the banner under a dark shade from the left,
 *  strongest behind the copy and gone before the right half. */
const FILL_SHADE =
  "linear-gradient(90deg, rgba(10,16,20,0.9) 0%, rgba(10,16,20,0.84) 28%, rgba(10,16,20,0.62) 42%, rgba(10,16,20,0.3) 53%, rgba(10,16,20,0) 64%)";
const FILL_TEXT = "[text-shadow:0_1px_3px_rgba(0,0,0,0.55)]";

/** Photo sits right of --il (the copy column ends around --pl). Only the photo's first --fw is
 *  faded into the banner colour; the rest of it shows at full strength under a ~2% tint. */
const overlay = (rgb: string) =>
  `linear-gradient(90deg, rgb(${rgb}) 0%, rgb(${rgb}) var(--il), rgba(${rgb},0.9) calc(var(--il) + var(--fw) * 0.25), rgba(${rgb},0.6) calc(var(--il) + var(--fw) * 0.5), rgba(${rgb},0.25) calc(var(--il) + var(--fw) * 0.75), rgba(${rgb},0.02) calc(var(--il) + var(--fw)), rgba(${rgb},0.02) 100%)`;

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
  const mouseX = useRef<number | null>(null);
  const dragged = useRef(false);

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
    // Runs for everyone, including visitors whose system asks for reduced motion (common on Windows,
    // where "Animation effects" is often off): for them the slides change with a plain fade (see globals.css).
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") goTo(bgRef.current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, goTo]);

  const slide = heroSlides[textIndex].theme;
  const baseTone: Tone = heroSlides[textIndex].dark ? TONES.dark : TONES.light;
  // Copy straight on a photo: plain black text throughout, no gold.
  const tone: Tone = heroSlides[textIndex].bleed
    ? {
        ...baseTone,
        badge: "border-ink/35 bg-white/75 text-ink",
        accent: "text-ink",
        tagline: "text-ink",
        dot: "text-ink",
      }
    : heroSlides[textIndex].fill
      ? {
          // Client banner design: white copy on the shaded photo, with dark pills for the badge,
          // the second button and the service chips.
          ...baseTone,
          badge: "border-brand/70 bg-ink/70 text-brand [text-shadow:none]",
          secondary: "border-white/25 bg-ink/75 text-white hover:bg-ink",
          tagline: "text-white/90",
          dot: "text-white/70",
          label: "text-white/75",
          card: "border-white/20 bg-ink/70 text-white [text-shadow:none]",
        }
      : baseTone;
  let i = 0; // stagger index for .reveal items

  const strip = slide.clients;
  const stripHidden = copyState === "leaving" || copyState === "hidden";
  // Mobile only: shorter client line on the hoarding and fencing banners.
  const mobileCaption = heroSlides[textIndex].image.includes("banner-hoarding")
    ? strip.caption.replace(/\s*&\s*contractors?\b/i, "")
    : heroSlides[textIndex].image.includes("banner-fence")
      ? strip.caption
          .replace(/\s*&\s*trusted\b/i, "")
          .replace(/\s+infrastructure\s*&\s*/i, " ")
      : strip.caption;

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Featured work"
        className="relative isolate aspect-[11/5] overflow-hidden border-b-4 border-brand bg-white text-ink [--pl:calc(4.5vw+52%)] [--il:calc(var(--pl)-20vw)] [--fw:26vw] lg:[--il:calc(var(--pl)-12vw)] lg:[--fw:18vw] lg:aspect-auto lg:h-[max(456px,calc(100vw*544/1865))] lg:[--pl:calc(6.5vw+min(42vw,620px))]"
        // Not paused on hover: on a desktop the mouse usually rests over this large banner, which
        // stopped the slides for good. Keyboard focus inside still holds them.
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        // Mouse drag left or right changes the slide too (a mouse has no swipe).
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button === 0) mouseX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse" || mouseX.current === null) return;
          const dx = e.clientX - mouseX.current;
          mouseX.current = null;
          if (Math.abs(dx) > 60) {
            dragged.current = true;
            goTo(bgRef.current + (dx < 0 ? 1 : -1));
          }
        }}
        onClickCapture={(e) => {
          // A drag must not also follow the link or button it ended on.
          if (dragged.current) {
            dragged.current = false;
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) goTo(bgRef.current + (dx < 0 ? 1 : -1));
        }}
      >
        {/* Backgrounds: each photo at its own proportions against the right edge (uncropped where the
            screen allows); only its leftmost part sits under the fade behind the copy. */}
        <div className="absolute inset-0 -z-10">
          {heroSlides.map((s, idx) =>
            mounted.has(idx) ? (
              <div
                key={s.image}
                className="hero-bg absolute inset-0"
                data-active={idx === bgIndex}
                aria-hidden={idx !== bgIndex}
                style={{
                  backgroundColor: `rgb(${s.dark ? TONES.dark.fade : TONES.light.fade})`,
                }}
              >
                <div
                  className={s.bleed || s.fill ? "absolute inset-0" : "absolute inset-y-0 aspect-[1865/544]"}
                  style={
                    s.bleed || s.fill
                      ? undefined
                      : {
                          right: `-${s.shift ?? 0}%`,
                          minWidth: `calc(100% - var(--il) + ${s.shift ?? 0}%)`,
                        }
                  }
                >
                  <Image
                    src={s.image}
                    alt={idx === bgIndex ? s.alt : ""}
                    fill
                    sizes="100vw"
                    quality={85}
                    preload={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    className="object-cover"
                    style={{ objectPosition: s.focus ?? "50% 50%" }}
                  />
                </div>
                {/* Mobile: no mask/shade on any banner, black or white. Desktop
                    unchanged: fence has no fade, a "fill" photo gets a dark shade. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 max-lg:hidden ${s.bleed ? "lg:hidden" : ""}`}
                  style={{
                    background: s.fill ? FILL_SHADE : overlay(s.dark ? TONES.dark.fade : TONES.light.fade),
                  }}
                />
              </div>
            ) : null,
          )}
        </div>

        {/* Copy: on the solid white or dark area, left of the photo. */}
        <div className="flex h-full items-center px-[4.5vw] pb-[3vw] lg:px-[6.5vw] lg:pb-6">
          <div
            key={textIndex}
            className={`hero-copy relative max-w-[52%] lg:max-w-[min(42vw,620px)] ${heroSlides[textIndex].bleed ? "[text-shadow:0_0_2px_rgba(255,255,255,0.95),0_0_10px_rgba(255,255,255,0.9)]" : heroSlides[textIndex].fill ? FILL_TEXT : ""}`}
            data-state={copyState}
          >
            <p
              className={`reveal inline-flex items-center gap-[1vw] rounded-full border px-[1.5vw] py-[0.5vw] text-[min(1.4vw,11px)] font-semibold uppercase leading-none tracking-[0.05em] ${tone.badge} lg:gap-1.5 lg:px-2.5 lg:py-1 lg:text-[10px] lg:tracking-[0.06em] 2xl:text-[11px]`}
              style={{ "--i": i++ } as React.CSSProperties}
            >
              <BadgeIcon name={slide.badge.icon} />
              {slide.badge.text}
            </p>
            <p
              className={`mt-[1.2vw] font-heading text-[min(3.5vw,30px)] font-bold leading-[1.15] tracking-[-0.01em] ${tone.title} lg:mt-2.5 lg:text-[clamp(26px,2.3vw,40px)]`}
            >
              {slide.titleRich ? (
                slide.titleRich.map((line, n) => (
                  <span key={n} className="reveal block" style={{ "--i": i++ } as React.CSSProperties}>
                    {line.map((part) => (
                      <span key={part.text} className={part.gold ? tone.accent : undefined}>
                        {part.text}
                      </span>
                    ))}
                  </span>
                ))
              ) : (
                <>
                  <span className="reveal block" style={{ "--i": i++ } as React.CSSProperties}>
                    {slide.title[0]}
                  </span>
                  <span
                    className={`reveal block ${slide.accent ? tone.accent : ""} ${slide.smallAccent ? "mt-[0.15em] text-[0.62em] leading-[1.25] tracking-normal" : ""}`}
                    style={{ "--i": i++ } as React.CSSProperties}
                  >
                    {slide.title[1]}
                  </span>
                </>
              )}
            </p>
            {slide.subtitle && (
              <p
                className={`reveal mt-[0.6vw] font-heading text-[min(2.3vw,16px)] font-medium leading-snug ${tone.title} lg:mt-1.5 lg:text-[clamp(16px,1.35vw,22px)]`}
                style={{ "--i": i++ } as React.CSSProperties}
              >
                {slide.subtitle}
              </p>
            )}
            <p
              className={`reveal mt-[1vw] flex flex-wrap items-center gap-x-[1vw] text-[min(1.9vw,14px)] font-medium leading-snug ${tone.tagline} lg:mt-2 lg:gap-x-2 lg:text-[clamp(13px,1vw,16px)]`}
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

            {!slide.statsLast && (
              <Stats
                theme={slide}
                tone={tone}
                boxed={heroSlides[textIndex].bleed}
                style={{ "--i": i++ } as React.CSSProperties}
              />
            )}

            <div
              className="reveal mt-[1.8vw] flex items-center gap-3 [text-shadow:none] lg:mt-4"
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
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="inline-flex h-[min(6vw,44px)] shrink-0 items-center gap-2 whitespace-nowrap rounded-[min(0.8vw,6px)] bg-[#15803d] px-[min(1.6vw,12px)] font-heading text-[13px] font-semibold text-white shadow-sm transition duration-300 hover:brightness-105 lg:h-11 lg:rounded-md lg:px-3 xl:px-5 xl:text-[15px]"
              >
                <SocialIcon name="whatsapp" className="size-[min(3.2vw,20px)] lg:size-5" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>
            </div>

            <Features
              theme={slide}
              tone={tone}
              style={{ "--i": i++ } as React.CSSProperties}
            />
            {slide.statsLast && (
              <div className="mt-3.5 hidden border-t border-white/20 lg:block [&>*]:mt-3">
                <Stats theme={slide} tone={tone} style={{ "--i": i++ } as React.CSSProperties} />
              </div>
            )}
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
                className="group grid h-6 min-w-6 place-items-center"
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

      {/* Client line for the banner on show: one style for every banner, a cream bar sitting on
          the banner's yellow line (the "Trusted contractor at major UAE venues" look). */}
      <div
        className="relative z-10 -mt-[18px] px-[4.5vw] pb-2 lg:px-[6.5vw]"
        aria-live="off"
      >
        <div
          className={`mx-auto flex min-h-8 w-fit max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-1 rounded-md border border-brand/50 bg-[#fdf7e1] px-2 py-1.5 sm:px-4 lg:px-6 shadow-[0_2px_8px_rgba(13,20,24,0.1)] transition-opacity duration-300 lg:gap-x-8 xl:h-9 xl:flex-nowrap xl:py-0 ${stripHidden ? "opacity-0" : "opacity-100"}`}
        >
          <p className="w-full shrink-0 whitespace-nowrap text-center font-heading text-[9px] font-bold uppercase tracking-normal text-ink sm:text-[11px] sm:tracking-[0.04em] lg:w-auto lg:text-[11px] xl:text-xs 2xl:text-[13px]">
            <span className="lg:hidden">{mobileCaption}</span>
            <span className="hidden lg:inline">{strip.caption}</span>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 lg:flex-nowrap lg:gap-x-5 2xl:gap-x-7">
            {strip.style === "venues"
              ? strip.logos.map((key) => (
                  <li
                    key={key}
                    className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-ink-2 lg:gap-2 lg:text-[13px]"
                  >
                    <Image
                      src={`/images/hero/logos/mark-${key}.webp`}
                      alt=""
                      width={64}
                      height={64}
                      className="h-3.5 w-auto lg:h-5"
                    />
                    {clientLogos[key].name}
                  </li>
                ))
              : strip.logos.map((key) => (
                  <li
                    key={key}
                    className="flex h-5 items-center lg:h-6"
                  >
                    <Image
                      src={`/images/hero/logos/${key}.webp`}
                      alt={clientLogos[key].name}
                      width={clientLogos[key].width}
                      height={96}
                      className="h-full w-auto max-w-[56px] object-contain sm:max-w-[64px] lg:max-w-[60px] xl:max-w-[80px] 2xl:max-w-[96px]"
                    />
                  </li>
                ))}
          </ul>
        </div>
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
  const cls = "size-[min(1.8vw,12px)] shrink-0 lg:size-3";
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
  boxed,
  style,
}: {
  theme: HeroTheme;
  tone: Tone;
  /** Solid white backing, for copy that sits straight on a photo. */
  boxed?: boolean;
  style: React.CSSProperties;
}) {
  if (theme.statsStyle === "plain")
    return (
      <ul className="reveal mt-4 hidden items-stretch lg:flex" style={style}>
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
      className={`reveal mt-4 hidden flex-wrap gap-y-2 lg:flex ${details ? "gap-x-4 xl:gap-x-5" : "gap-x-6 xl:gap-x-8"} ${boxed ? "w-fit rounded-lg bg-white px-2.5 py-1.5 shadow-[0_2px_6px_rgba(13,23,29,0.12)] [text-shadow:none] !gap-x-3" : ""}`}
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
      <ul className="reveal mt-4 hidden gap-2.5 lg:flex xl:gap-3" style={style}>
        {theme.features.map((f) => (
          <li
            key={f.label}
            className={`flex h-[70px] w-[92px] flex-col items-center justify-center gap-1.5 rounded-lg border px-1.5 text-center text-[11px] font-medium leading-tight xl:h-[76px] xl:w-[104px] xl:text-xs ${tone.card}`}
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
  if (theme.featuresStyle === "badges")
    return (
      <ul className="reveal mt-4 hidden gap-2.5 [text-shadow:none] lg:flex xl:gap-3" style={style}>
        {theme.features.map((f) => (
          <li
            key={f.label}
            className="relative flex h-[74px] w-[92px] flex-col items-center overflow-hidden rounded-lg border border-black/10 bg-white px-1 text-center text-[11px] font-semibold leading-[1.15] text-ink shadow-[0_2px_6px_rgba(13,23,29,0.12)] xl:h-[82px] xl:w-[106px] xl:text-xs xl:leading-[1.15]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[26px] bg-brand xl:h-[30px]"
            />
            <span className="relative mt-1.5 grid size-9 shrink-0 place-items-center rounded-full border-2 border-brand bg-white xl:size-10">
              <HeroIcon name={f.icon} className="size-5 text-ink xl:size-6" />
            </span>
            <span className="flex flex-1 items-center">{f.label}</span>
          </li>
        ))}
      </ul>
    );
  if (theme.featuresStyle === "buttons")
    return (
      <ul
        className="reveal mt-3.5 hidden w-[min(46vw,560px)] grid-cols-3 gap-1.5 lg:grid xl:gap-2"
        style={style}
      >
        {theme.features.map((f) => (
          <li key={f.label}>
            <Link
              href={f.href ?? theme.cta.href}
              className="group flex h-8 items-center gap-1.5 rounded-lg border border-[#e0a100]/70 [text-shadow:none] bg-gradient-to-br from-[#ffcf2e] via-[#ffc41a] to-[#f5a800] px-2 font-heading text-[11px] font-bold text-ink shadow-[0_2px_5px_rgba(13,23,29,0.18),inset_0_1px_0_rgba(255,255,255,0.35)] transition hover:from-[#ffc61a] hover:via-[#f9b90a] hover:to-[#eaa000] xl:h-9 xl:gap-2 xl:rounded-[10px] xl:px-3 xl:text-[13px]"
            >
              <HeroIcon name={f.icon} className="size-[18px] xl:size-[22px]" />
              <span className="whitespace-nowrap">{f.label}</span>
              <svg
                viewBox="0 0 16 16"
                className="ml-auto size-3 shrink-0 opacity-55 transition-transform group-hover:translate-x-0.5 xl:size-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    );
  if (theme.featuresStyle === "chips")
    return (
      <ul className="reveal mt-4 hidden w-[min(54vw,640px)] flex-wrap gap-1.5 lg:flex xl:w-[600px] 2xl:w-[640px]" style={style}>
        {theme.features.map((f) => (
          <li
            key={f.label}
            className={`flex h-6 items-center gap-1.5 whitespace-nowrap rounded-md border px-2 text-[10px] font-medium xl:h-7 xl:text-[11px] 2xl:gap-2 2xl:px-2.5 2xl:text-xs ${tone.card}`}
          >
            <HeroIcon name={f.icon} className={`size-3 xl:size-3.5 ${tone.icon}`} />
            {f.label}
          </li>
        ))}
      </ul>
    );
  return (
    <div
      className={`reveal mt-4 hidden border-t pt-3 lg:block ${tone.rule}`}
      style={style}
    >
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 xl:gap-x-5 2xl:gap-x-6">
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
