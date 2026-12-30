"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Slides advance on their own this often; hovering, focusing or dragging the carousel holds them. */
const AUTOPLAY_MS = 5000;

/**
 * Scroll-snap image carousel: two images per view on larger screens, arrows and page dots.
 * A trackpad or a finger scrolls it sideways natively; a mouse (the usual Windows setup) cannot,
 * so it also slides by click-and-drag and advances on its own.
 */
export function PortfolioGallery({ images }: { images: { src: string; alt: string }[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(Math.ceil(images.length / 2));

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const perView = Math.max(1, Math.round(el.clientWidth / (el.querySelector("li")?.clientWidth || el.clientWidth)));
      setPages(Math.ceil(images.length / perView));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [images.length]);

  const goTo = (p: number) => {
    const el = track.current;
    if (!el) return;
    const next = (p + pages) % pages;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  // Autoplay, held while the pointer or keyboard focus is on the carousel or the tab is hidden.
  const [held, setHeld] = useState(false);
  const pagesRef = useRef(pages);
  useEffect(() => {
    pagesRef.current = pages;
  }, [pages]);
  useEffect(() => {
    if (held) return;
    const id = window.setInterval(() => {
      const el = track.current;
      if (!el || pagesRef.current < 2 || document.visibilityState !== "visible") return;
      const now = Math.round(el.scrollLeft / el.clientWidth);
      el.scrollTo({ left: ((now + 1) % pagesRef.current) * el.clientWidth, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [held]);

  // Click-and-drag with a mouse. Snapping is switched off while dragging and the nearest page is
  // settled on release; a drag also swallows the click that would follow it.
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    e.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const el = e.currentTarget;
    const dx = e.clientX - d.x;
    const from = Math.round(d.left / el.clientWidth);
    // A short flick is enough to move one page; otherwise settle on the nearest.
    const target = Math.abs(dx) > 50 ? from + (dx < 0 ? 1 : -1) : Math.round(el.scrollLeft / el.clientWidth);
    const max = Math.max(0, pagesRef.current - 1);
    el.scrollTo({ left: Math.min(max, Math.max(0, target)) * el.clientWidth, behavior: "smooth" });
    // Snapping comes back once the glide has had time to finish.
    window.setTimeout(() => setDragging(false), 450);
  };

  return (
    <div
      className="relative"
      aria-roledescription="carousel"
      aria-label="Project gallery"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
    >
      <ul
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (dragging) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        className={`flex cursor-grab overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden ${dragging ? "" : "snap-x snap-mandatory"}`}
      >
        {images.map((img, i) => (
          <li key={img.src} className="w-full shrink-0 snap-start px-2 md:w-1/2 md:px-3" aria-label={`${i + 1} of ${images.length}`}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl shadow-[0_18px_30px_-18px_rgba(13,23,29,0.55)]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1200px) 560px, (min-width: 768px) 46vw, 92vw"
                quality={85}
                loading={i < 2 ? "eager" : "lazy"}
                draggable={false}
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <>
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => goTo(page + dir)}
              aria-label={dir === -1 ? "Previous images" : "Next images"}
              className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-brand bg-ink text-white shadow-lg transition hover:bg-brand hover:text-ink ${
                dir === -1 ? "-left-2 md:-left-6" : "-right-2 md:-right-6"
              }`}
            >
              <svg viewBox="0 0 16 16" className={`size-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </button>
          ))}
          {pages > 14 ? (
            <p className="mt-6 text-center font-heading text-[14px] font-bold text-ink-2" aria-live="polite">
              {page + 1} / {pages}
            </p>
          ) : (
          <div className="mt-6 flex flex-wrap justify-center" role="group" aria-label="Choose images">
            {Array.from({ length: pages }, (_, p) => (
              <button
                key={p}
                type="button"
                onClick={() => goTo(p)}
                aria-label={`Show images ${p + 1} of ${pages}`}
                aria-current={p === page}
                className="grid size-6 place-items-center"
              >
                <span className={`block rounded-full transition-all ${p === page ? "size-4 bg-brand" : "size-2.5 bg-ink-2/70"}`} />
              </button>
            ))}
          </div>
          )}
        </>
      )}
    </div>
  );
}
