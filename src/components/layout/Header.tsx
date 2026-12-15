"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { usePathname } from "next/navigation";
import { contact, mainNav, type NavGroup, type NavItem } from "@/lib/site";
import { ChevronDown, MenuIcon, PhoneIcon } from "@/components/icons";

const linkCls =
  "rounded-full px-3.5 py-2 text-[14px] font-semibold leading-[21px] text-ink-2 transition-colors hover:text-brand-dark";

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

function MenuThumb({ src, show, className }: { src: string; show: boolean; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-md bg-surface ${className}`}>
      {show && <Image src={src} alt="" fill sizes="96px" quality={60} className="object-cover" />}
    </span>
  );
}

/** A Portfolios column: the group title and its services, each with a picture. Not headings: the menu is on every page, before its h1. */
function MegaGroup({
  group,
  show,
  twoCols = false,
  onNavigate,
}: {
  group: NavGroup;
  show: boolean;
  twoCols?: boolean;
  onNavigate: () => void;
}) {
  const title = (
    <>
      <MenuThumb src={group.image} show={show} className="h-11 w-14" />
      <span>{group.label}</span>
    </>
  );
  const titleCls = "flex items-center gap-3 font-heading text-[15px] font-bold text-ink";
  return (
    <div>
      <p>
        {group.href ? (
          <Link href={group.href} prefetch={false} onClick={onNavigate} className={`${titleCls} rounded-lg transition-colors hover:text-brand-dark`}>
            {title}
          </Link>
        ) : (
          <span className={titleCls}>{title}</span>
        )}
      </p>
      {group.links.length > 0 && (
        <ul className={`mt-3 grid gap-x-5 gap-y-1 border-t border-line pt-3 ${twoCols ? "grid-cols-2" : ""}`}>
          {group.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                prefetch={false}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-lg p-1.5 text-[13.5px] font-medium leading-tight text-ink-2 transition-colors hover:bg-surface hover:text-brand-dark"
              >
                <MenuThumb src={link.image} show={show} className="h-9 w-12" />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MegaMenu({ item }: { item: Extract<NavItem, { groups: NavGroup[] }> }) {
  // Thumbnails load the first time the menu opens, not with every page.
  const [show, setShow] = useState(false);
  const dd = useDropdown();
  const [signage, events, ...rest] = item.groups;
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
        className={`${linkCls} inline-flex items-center gap-1`}
        aria-haspopup="true"
        aria-expanded={!dd.closed}
        onClick={dd.open}
      >
        {item.label}
        <ChevronDown className={`size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 ${dd.chevronCls}`} />
      </button>
      {/* Spans the header; the top padding bridges the gap between the button and the panel. */}
      <div data-dropdown-panel className={`invisible absolute inset-x-0 top-[calc(100%-18px)] z-50 pt-[18px] opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${dd.panelCls}`}>
        <div className="border-y border-line bg-white shadow-[0_24px_48px_-24px_rgba(13,23,29,0.35)]">
          <div className="container-site grid grid-cols-12 gap-8 py-7">
            <div className="col-span-6">
              <MegaGroup group={signage} show={show} twoCols onNavigate={dd.close} />
            </div>
            <div className="col-span-3 border-l border-line pl-8">
              <MegaGroup group={events} show={show} onNavigate={dd.close} />
            </div>
            <div className="col-span-3 space-y-5 border-l border-line pl-8">
              {rest.map((group) => (
                <MegaGroup key={group.label} group={group} show={show} onNavigate={dd.close} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function DesktopItem({ item }: { item: NavItem }) {
  if ("href" in item) {
    return (
      <li>
        <Link href={item.href} className={linkCls}>
          {item.label}
        </Link>
      </li>
    );
  }

  if ("groups" in item) return <MegaMenu item={item} />;
  return <LinksDropdown item={item} />;
}

function LinksDropdown({ item }: { item: Extract<NavItem, { links: unknown }> }) {
  const dd = useDropdown();
  return (
    <li className="group relative" {...dd.itemProps}>
      <button
        type="button"
        className={`${linkCls} inline-flex items-center gap-1`}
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
      <li className="border-b border-line">
        <Link href={item.href} prefetch={false} onClick={onNavigate} className="block py-3.5 font-semibold text-ink-2">
          {item.label}
        </Link>
      </li>
    );
  }
  const links = "groups" in item ? item.groups.flatMap((g) => (g.href ? [{ label: g.label, href: g.href }, ...g.links] : g.links)) : item.links;
  return (
    <li className="border-b border-line">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold text-ink-2">
          {item.label}
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="grid grid-cols-2 gap-x-4 pb-3">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={onNavigate} className="block py-1.5 text-[14px] text-muted">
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
      className={`sticky top-0 z-40 border-b border-transparent bg-white backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_10px_30px_-20px_rgba(13,23,29,0.45)]" : ""
      }`}
    >
      <div className="container-site flex h-[64px] items-center justify-between gap-4 lg:h-[73px]">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Professional Neon Advertising"
            width={489}
            height={139}
            sizes="229px"
            loading="eager"
            className="h-[52px] w-auto lg:h-[65px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {mainNav.map((item) => (
              <DesktopItem key={item.label} item={item} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={contact.phones.landline.href}
            className="hidden items-center gap-2.5 rounded-lg bg-brand px-3 py-1.5 text-ink transition hover:brightness-95 sm:flex"
          >
            <PhoneIcon className="size-4" />
            <div className="leading-tight">
              <span className="block text-[11px] font-semibold opacity-75">Get Consultation</span>
              <span className="block text-[13px] font-bold">{contact.phones.landline.display}</span>
            </div>
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg text-ink lg:hidden"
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
        hidden={!open}
        className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-white px-5 pb-8 lg:hidden"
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
      </div>
    </header>
  );
}
