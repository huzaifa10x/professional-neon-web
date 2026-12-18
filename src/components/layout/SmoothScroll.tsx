"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, eased page scrolling for mouse wheels and trackpads (touch keeps the phone's own
 * scrolling). Skipped for visitors who ask their system for reduced motion. Same-page anchor
 * links glide too; add data-lenis-prevent to any element that scrolls on its own.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -80 } });
    return () => lenis.destroy();
  }, []);
  return null;
}
