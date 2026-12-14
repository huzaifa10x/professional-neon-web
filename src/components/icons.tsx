import type { SVGProps } from "react";
import type { HeroIcon } from "@/content/home";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Line icons used in the hero feature row. */
const heroPaths: Record<HeroIcon, React.ReactNode> = {
  stand: (
    <>
      <path d="M4 20V7l8-4 8 4v13" />
      <path d="M4 7h16M9 20v-6h6v6M8 11h8" />
    </>
  ),
  modular: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <path d="M13 17h8M17 13v8" />
    </>
  ),
  cube: (
    <>
      <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z" />
      <path d="m3 7 9 5 9-5M12 12v10" />
    </>
  ),
  hammer: (
    <>
      <path d="m14 7-9.5 9.5a2.1 2.1 0 0 0 3 3L17 10" />
      <path d="m12 5 4-3 6 6-3 4-2-2-3 1-2-2 1-3-1-1Z" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a4 4 0 0 0 5.2 5.2l-8.6 8.6a2.1 2.1 0 0 1-3-3l8.6-8.6a4 4 0 0 0-5.2-5.2l2.6 2.6-.6 2.6-2.6.6-2.6-2.6" />
  ),
  led: (
    <>
      <rect x="2" y="4" width="20" height="13" rx="1.5" />
      <path d="M8 21h8M12 17v4M7 8.5h.01M12 8.5h.01M17 8.5h.01M7 12.5h.01M12 12.5h.01M17 12.5h.01" />
    </>
  ),
  letters: (
    <>
      <path d="M3 19 7.5 5h1L13 19M4.6 14h6.8" />
      <path d="M15 5h3.5a3 3 0 0 1 0 6H15V5Zm0 6h4a3 3 0 0 1 0 6h-4v-6Z" />
    </>
  ),
  sign: (
    <>
      <path d="M12 3v18M8 21h8" />
      <path d="M5 5h11l3 2.5L16 10H5V5ZM19 12H8l-3 2.5L8 17h11v-5Z" />
    </>
  ),
  stage: (
    <>
      <path d="M2 4h20M4 4v4a8 3 0 0 0 16 0V4" />
      <path d="M3 20h18M5 20v-4h14v4" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="3" width="18" height="12" rx="1" />
      <path d="M12 15v6M7 21h10M10 7l4 2-4 2V7Z" />
    </>
  ),
  speaker: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <circle cx="12" cy="14" r="4" />
      <path d="M12 6h.01" />
    </>
  ),
  fence: (
    <>
      <path d="M4 21V6l2-3 2 3v15M10 21V6l2-3 2 3v15M16 21V6l2-3 2 3v15" />
      <path d="M2 10h20M2 16h20" />
    </>
  ),
  print: (
    <>
      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 14h12v8H6v-8Z" />
    </>
  ),
  brush: (
    <>
      <path d="M9.06 11.9 17.5 3.5a2.1 2.1 0 0 1 3 3l-8.4 8.44" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02Z" />
    </>
  ),
  banner: (
    <>
      <path d="M4 21V3M20 21V3" />
      <rect x="4" y="5" width="16" height="9" rx="0.5" />
      <path d="M7.5 8.5h9M7.5 11h5.5" />
    </>
  ),
  vinyl: (
    <>
      <path d="M2 16V9.5A1.5 1.5 0 0 1 3.5 8H14l4 4h2.5A1.5 1.5 0 0 1 22 13.5V16h-2" />
      <path d="M9 16h6M4 16H2" />
      <circle cx="6.5" cy="16.5" r="2" />
      <circle cx="17.5" cy="16.5" r="2" />
      <path d="M5 12h8" />
    </>
  ),
  sticker: (
    <>
      <path d="M15 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h7l8-8V9" />
      <path d="M21 9v4h-5a3 3 0 0 0-3 3v5" />
      <path d="M15 3v3a3 3 0 0 0 3 3h3" />
    </>
  ),
  roll: (
    <>
      <ellipse cx="7" cy="12" rx="4" ry="7" />
      <ellipse cx="7" cy="12" rx="1.5" ry="2.6" />
      <path d="M7 5h12v14H7" />
      <path d="M13 9.5h3M13 14.5h3" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M12 3v18M3 12h18" />
      <path d="m6 9 3-3M15 18l3-3" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m9.5 14.5-1.5 7 4-2 4 2-1.5-7" />
      <path d="m9.8 9 1.5 1.5 3-3" />
    </>
  ),
  crowd: (
    <>
      <circle cx="12" cy="7" r="2.5" />
      <circle cx="5.5" cy="9" r="2" />
      <circle cx="18.5" cy="9" r="2" />
      <path d="M7.5 20v-2.5a4.5 4.5 0 0 1 9 0V20M2 20v-1.5A3.5 3.5 0 0 1 5.5 15M22 20v-1.5a3.5 3.5 0 0 0-3.5-3.5" />
    </>
  ),
  factory: (
    <>
      <path d="M2 21V10l6 3.5V10l6 3.5V5h3l1 6h4v10H2Z" />
      <path d="M6 17h2M11 17h2M16 17h2" />
    </>
  ),
  box: (
    <>
      <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z" />
      <path d="m3 7 9 5 9-5M12 12v10M7.5 4.5l9 5" />
    </>
  ),
};

export function HeroFeatureIcon({ name, ...props }: IconProps & { name: HeroIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...props}>
      {heroPaths[name]}
    </svg>
  );
}

export function SocialIcon({ name, ...props }: IconProps & { name: string }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true, ...props };
  switch (name) {
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} {...stroke}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} fill="currentColor">
          <path d="M6.9 8.8H3.6V20h3.3V8.8ZM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.6c0-3-.7-5.1-4.1-5.1-1.6 0-2.7.9-3.2 1.7V8.8H10V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3l-.1-6.4Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common} fill="currentColor">
          <path d="M19.1 4.9A9.9 9.9 0 0 0 3.5 16.8L2 22l5.4-1.4a9.9 9.9 0 0 0 4.7 1.2h.1A9.9 9.9 0 0 0 19.1 4.9ZM12.2 20.1a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3.2.8.9-3.1-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function ChevronDown(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} strokeWidth={1.4} {...props}>
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} strokeWidth={1.4} {...props}>
      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...props}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function MenuIcon({ open, ...props }: IconProps & { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={2} {...props}>
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}
