"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, mainNav, type NavItem } from "@/lib/site";
import { ChevronDown, MenuIcon, PhoneIcon } from "@/components/icons";

const linkCls =
  "rounded-full px-3.5 py-2 text-[14px] font-semibold leading-[21px] text-ink-2 transition-colors hover:text-brand-dark";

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

  const isMega = "groups" in item;
  return (
    <li className="group relative">
      <button type="button" className={`${linkCls} inline-flex items-center gap-1`} aria-haspopup="true">
        {item.label}
        <ChevronDown className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </button>
      <div
        className={`invisible absolute top-full z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
          isMega ? "left-1/2 -translate-x-1/2" : "left-0"
        }`}
      >
        <div className="rounded-xl border border-line bg-white p-5 shadow-[0_24px_48px_-24px_rgba(13,23,29,0.35)]">
          {isMega ? (
            <div className="grid w-[640px] grid-cols-3 gap-6">
              {/* First two groups get a column each; the short ones share the third. */}
              {[item.groups.slice(0, 1), item.groups.slice(1, 2), item.groups.slice(2)].map((column, ci) => (
                <div key={ci} className="space-y-5">
                  {column.map((group) => (
                    <div key={group.label}>
                      {/* Column titles are h3s, as in the live site's menu. */}
                      <h3 className="eyebrow mb-2">
                        {group.href ? (
                          <Link href={group.href} prefetch={false} className="hover:underline">
                            {group.label}
                          </Link>
                        ) : (
                          group.label
                        )}
                      </h3>
                      {group.links.length > 0 && (
                        <ul className="space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link href={link.href} prefetch={false} className="block py-1 text-[13.5px] text-ink-2 hover:text-brand-dark">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <ul className="w-52 space-y-1">
              {item.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="block py-1 text-[13.5px] text-ink-2 hover:text-brand-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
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
      className={`sticky top-0 z-40 border-b border-transparent bg-white/95 backdrop-blur-md transition-shadow ${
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
              <h3 className="block text-[11px] font-semibold opacity-75">Get Consultation</h3>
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
