"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { usePathname } from "next/navigation";
import { contact, mainNav, type NavGroup, type NavItem } from "@/lib/site";
import { ChevronDown, MenuIcon, PhoneIcon, SocialIcon } from "@/components/icons";

/** Nav links on the dark header: white, yellow on hover/focus, yellow with an underline when current. */
const linkCls =
  "relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold leading-[21px] text-white/85 xl:text-[14px] 2xl:px-3.5 outline-none transition-colors hover:text-brand focus-visible:text-brand focus-visible:ring-2 focus-visible:ring-brand/60 after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0 2xl:after:inset-x-3.5 after:h-0.5 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity";
const activeCls = "text-brand! after:opacity-100";

/** Whether a nav item points at the current page (or, for a dropdown, one of its pages). */
function isCurrent(item: NavItem, pathname: string) {
  const hrefs =
    "href" in item
      ? [item.href]
      : "groups" in item
        ? item.groups.flatMap((g) => [...(g.href ? [g.href] : []), ...g.links.map((l) => l.href)])
        : [];
  return hrefs.some((href) => href === pathname);
}

/**
 * Desktop dropdowns open on hover and focus (pure CSS). This adds a "closed" override so a
 * dropdown also shuts when one of its links is clicked, when the route changes while it is
 * open, or on Escape. The override lifts once the pointer moves outside the button and the
 * panel area, or focus comes back from outside. (A plain pointerleave is not used: hiding the
 * panel under a still pointer fires one, which would reopen the menu straight away.)
 */
/** Whether a dropdown is showing: hovered, or focus is inside it. */
function isShown(li: HTMLElement | null) {
  return Boolean(li && (li.matches(":hover") || li.contains(document.activeElement)));
}

function shut(li: HTMLElement | null, setClosed: (v: boolean) => void) {
  setClosed(true);
  const active = document.activeElement;
  if (active instanceof HTMLElement && li?.contains(active)) active.blur();
}

function useDropdown() {
  const ref = useRef<HTMLLIElement>(null);
  const [closed, setClosed] = useState(false);
  const pathname = usePathname();

  const close = () => shut(ref.current, setClosed);

  // Route changed (link click, back/forward, programmatic navigation): close if open.
  const firstPath = useRef(pathname);
  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = pathname;
    if (isShown(ref.current)) shut(ref.current, setClosed);
  }, [pathname]);

  // Escape closes it whether it was opened by hover or by keyboard.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && isShown(ref.current)) shut(ref.current, setClosed);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lift the override once the pointer is outside the button and the (hidden) panel.
  useEffect(() => {
    if (!closed) return;
    const onMove = (e: PointerEvent) => {
      const li = ref.current;
      if (!li) return;
      const panel = li.querySelector<HTMLElement>("[data-dropdown-panel]");
      const inside = [li, panel].some((el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      });
      if (!inside) setClosed(false);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [closed]);

  const itemProps = {
    ref,
    onFocus: (e: FocusEvent<HTMLLIElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setClosed(false);
    },
  };
  /** Forces the panel shut while `closed`, over the hover/focus-within classes. */
  const panelCls = closed ? "invisible! opacity-0! pointer-events-none" : "";
  const chevronCls = closed ? "rotate-0!" : "";
  return { closed, close, open: () => setClosed(false), itemProps, panelCls, chevronCls };
}

/** The Portfolios mega menu: the six services as picture cards, each opening its service page. */
function MegaMenu({ item, active }: { item: Extract<NavItem, { groups: NavGroup[] }>; active: boolean }) {
  // Pictures load the first time the menu opens, not with every page.
  const [show, setShow] = useState(false);
  const dd = useDropdown();
  return (
    <li
      className="group"
      {...dd.itemProps}
      onPointerEnter={() => setShow(true)}
      onFocus={(e) => {
        setShow(true);
        dd.itemProps.onFocus(e);
      }}
    >
      <button
        type="button"
        className={`${linkCls} inline-flex items-center gap-1 group-hover:text-brand ${active ? activeCls : ""}`}
        aria-haspopup="true"
        aria-expanded={!dd.closed}
        onClick={dd.open}
      >
        {item.label}
        <ChevronDown className={`size-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180 ${dd.chevronCls}`} />
      </button>
      {/* Spans the header; the top padding bridges the gap between the button and the panel.
          Opening: the panel fades and slides down, then the cards rise in one after another. */}
      <div
        data-dropdown-panel
        className={`invisible absolute inset-x-0 top-[calc(100%-16px)] z-50 -translate-y-2 pt-[18px] opacity-0 transition-[opacity,transform,visibility] duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none ${dd.panelCls}`}
      >
        <div className="border-y border-line bg-white shadow-[0_24px_48px_-24px_rgba(13,23,29,0.35)]">
          <ul className="container-site grid grid-cols-6 gap-4 py-7 xl:gap-5">
            {item.groups.map((g, i) => (
              <li
                key={g.label}
                style={{ transitionDelay: `${60 + i * 45}ms` }}
                className="translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
              >
                <Link
                  href={g.href ?? "/"}
                  prefetch={false}
                  onClick={dd.close}
                  className="group/card flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white outline-none transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_16px_30px_-16px_rgba(13,23,29,0.45)] focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/60"
                >
                  <span className="relative block aspect-[16/10] shrink-0 overflow-hidden bg-surface">
                    {show && (
                      <Image
                        src={g.image}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 190px, 16vw"
                        quality={70}
                        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                      />
                    )}
                  </span>
                  <span className="flex min-h-[58px] flex-1 items-center justify-between gap-2 border-t-2 border-brand px-3 py-2.5 font-heading text-[13px] font-bold leading-snug text-ink xl:text-[14px]">
                    {g.label}
                    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-brand-dark transition-transform duration-300 group-hover/card:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isCurrent(item, pathname);
  if ("href" in item) {
    return (
      <li>
        <Link href={item.href} className={`${linkCls} ${active ? activeCls : ""}`} aria-current={active ? "page" : undefined}>
          {item.label}
        </Link>
      </li>
    );
  }

  if ("groups" in item) return <MegaMenu item={item} active={active} />;
  return <LinksDropdown item={item} />;
}

function LinksDropdown({ item }: { item: Extract<NavItem, { links: unknown }> }) {
  const dd = useDropdown();
  return (
    <li className="group relative" {...dd.itemProps}>
      <button
        type="button"
        className={`${linkCls} inline-flex items-center gap-1 group-hover:text-brand`}
        aria-haspopup="true"
        aria-expanded={!dd.closed}
        onClick={dd.open}
      >
        {item.label}
        <ChevronDown className={`size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 ${dd.chevronCls}`} />
      </button>
      <div
        data-dropdown-panel
        className={`invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${dd.panelCls}`}
      >
        <div className="rounded-xl border border-line bg-white p-5 shadow-[0_24px_48px_-24px_rgba(13,23,29,0.35)]">
          <ul className="w-52 space-y-1">
            {item.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  onClick={dd.close}
                  className="block py-1 text-[13.5px] text-ink-2 hover:text-brand-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

function MobileItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  if ("href" in item) {
    return (
      <li className="border-b border-white/10">
        <Link href={item.href} prefetch={false} onClick={onNavigate} className="block py-3.5 font-semibold text-white/90 hover:text-brand">
          {item.label}
        </Link>
      </li>
    );
  }
  if ("groups" in item) {
    return (
      <li className="border-b border-white/10">
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold text-white/90 group-open:text-brand">
            {item.label}
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="grid grid-cols-2 gap-2.5 pb-4">
            {item.groups.map((g) => (
              <li key={g.label}>
                <a
                  href={g.href}
                  onClick={onNavigate}
                  className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] active:border-brand"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={g.image} alt="" fill sizes="45vw" quality={60} loading="lazy" className="object-cover" />
                  </span>
                  <span className="flex min-h-[46px] items-center px-2.5 py-2 text-[13px] font-semibold leading-snug text-white/90">{g.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </li>
    );
  }
  const links = item.links;
  return (
    <li className="border-b border-white/10">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold text-white/90 group-open:text-brand">
          {item.label}
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="grid grid-cols-2 gap-x-4 pb-3">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={onNavigate} className="block py-1.5 text-[14px] text-white/65 hover:text-brand">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-brand bg-[#111a20] transition-shadow ${
        scrolled ? "shadow-[0_12px_30px_-18px_rgba(0,0,0,0.6)]" : ""
      }`}
    >
      {/* Desktop edges match the home banner: logo on the banner copy's left edge
          (6.5vw, then the 1200px container edge from 1600px) and the call/WhatsApp
          buttons on the banner arrows' right edge (3vw, then the container edge). */}
      <div className="mx-auto flex h-[64px] w-full max-w-[1200px] items-center gap-4 px-5 md:px-6 lg:h-[73px] lg:max-w-none lg:gap-8 lg:pl-[6.5vw] lg:pr-[3vw] min-[100rem]:pl-[calc(50%-600px)] min-[100rem]:pr-[calc(50%-600px)]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* New 3D mark; a soft light glow keeps its black half visible on the dark header. */}
          <Image
            src="/images/logo-mark-3d.png"
            alt=""
            width={379}
            height={400}
            sizes="56px"
            loading="eager"
            className="h-[42px] w-auto drop-shadow-[0_0_1.5px_rgba(255,255,255,0.75)] xl:h-[50px]"
          />
          <Image
            src="/images/logo-wordmark.png"
            alt="Professional Neon Advertising & Production"
            width={608}
            height={103}
            sizes="(min-width: 1280px) 200px, 170px"
            quality={60}
            loading="eager"
            className="h-[28px] w-auto xl:h-[34px]"
          />
        </Link>

        {/* Nav centred in the space between the logo and the call buttons,
            so the gap is equal on both sides. */}
        <nav aria-label="Main" className="hidden lg:flex lg:flex-1 lg:justify-center">
          <ul className="flex items-center">
            {mainNav.map((item) => (
              <DesktopItem key={item.label} item={item} pathname={pathname} />
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={contact.phones.landline.href}
            aria-label={`Get Consultation ${contact.phones.landline.display}`}
            className="hidden items-center gap-2.5 rounded-lg bg-brand px-3 py-1.5 text-ink transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex"
          >
            <PhoneIcon className="size-4" />
            <div className="whitespace-nowrap leading-tight lg:max-xl:hidden">
              <span className="block text-[11px] font-semibold opacity-75">Get Consultation</span>
              <span className="block text-[13px] font-bold">{contact.phones.landline.display}</span>
            </div>
          </a>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with us on WhatsApp: ${contact.phones.mobile.display}`}
            className="hidden items-center gap-2.5 rounded-lg bg-[#15803d] px-3 py-1.5 text-white transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:flex"
          >
            <SocialIcon name="whatsapp" className="size-5" />
            <div className="whitespace-nowrap leading-tight lg:max-xl:hidden">
              <span className="block text-[11px] font-semibold">WhatsApp</span>
              <span className="block text-[13px] font-bold">{contact.phones.mobile.display}</span>
            </div>
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg text-white hover:text-brand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} className="size-6" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        data-lenis-prevent
        hidden={!open}
        className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-white/10 bg-[#111a20] px-5 pb-8 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul>
            {mainNav.map((item) => (
              <MobileItem key={item.label} item={item} onNavigate={() => setOpen(false)} />
            ))}
          </ul>
        </nav>
        <a
          href={contact.phones.landline.href}
          className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-brand py-3 font-bold text-ink"
        >
          <PhoneIcon className="size-4" /> Get Consultation {contact.phones.landline.display}
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#15803d] py-3 font-bold text-white"
        >
          <SocialIcon name="whatsapp" className="size-5" /> WhatsApp {contact.phones.mobile.display}
        </a>
      </div>
    </header>
  );
}
