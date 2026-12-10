"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RECAPTCHA_SITE_KEY } from "@/lib/inquiry";

/**
 * Google reCAPTCHA v2 checkbox, without an npm package. Google's script is loaded once,
 * only when a form scrolls near the screen, and each form renders its own widget.
 * With no site key (NEXT_PUBLIC_RECAPTCHA_SITE_KEY unset) nothing loads and `enabled` is false.
 */

type Grecaptcha = {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      theme?: "light" | "dark";
    },
  ) => number;
  reset: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __pnRecaptchaLoaded?: () => void;
  }
}

let loader: Promise<Grecaptcha> | null = null;

function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      window.__pnRecaptchaLoaded = () => resolve(window.grecaptcha as Grecaptcha);
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js?onload=__pnRecaptchaLoaded&render=explicit";
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        loader = null;
        reject(new Error("reCAPTCHA failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return loader;
}

export type CaptchaStatus = "off" | "loading" | "ready" | "failed";

export function useRecaptcha(theme: "light" | "dark" = "light") {
  const enabled = RECAPTCHA_SITE_KEY !== "";
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<CaptchaStatus>(enabled ? "loading" : "off");

  useEffect(() => {
    const el = containerRef.current;
    if (!enabled || !el) return;
    let cancelled = false;

    const render = () => {
      loadRecaptcha()
        .then((g) => {
          if (cancelled || widgetId.current !== null || !el.isConnected) return;
          widgetId.current = g.render(el, {
            sitekey: RECAPTCHA_SITE_KEY,
            theme,
            callback: (t) => setToken(t),
            "expired-callback": () => setToken(""),
            "error-callback": () => setToken(""),
          });
          setStatus("ready");
        })
        .catch(() => !cancelled && setStatus("failed"));
    };

    // Load Google's script only when the form is about to be seen.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          render();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [enabled, theme]);

  const reset = useCallback(() => {
    setToken("");
    if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
  }, []);

  return { enabled, token, status, reset, containerRef };
}
