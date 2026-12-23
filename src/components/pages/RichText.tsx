import Link from "next/link";

/** Renders text in which `[label](/path/)` marks an inline link (as on the live pages) and `**text**` bold. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const b = part.match(/^\*\*([^*]+)\*\*$/);
        if (b)
          return (
            <strong key={i} className="font-semibold text-ink-2">
              {b[1]}
            </strong>
          );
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
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
