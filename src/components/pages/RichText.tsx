import Link from "next/link";

/** Renders text in which `[label](/path/)` marks an inline link (as on the live pages). */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        const [, label, href] = m;
        return href.startsWith("/") ? (
          <Link key={i} href={href} className="prose-link">
            {label}
          </Link>
        ) : (
          <a key={i} href={href} className="prose-link">
            {label}
          </a>
        );
      })}
    </>
  );
}

/** Text without the link markup, for meta tags and structured data. */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
