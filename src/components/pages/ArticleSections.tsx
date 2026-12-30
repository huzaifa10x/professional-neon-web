import Image from "next/image";
import Link from "next/link";
import { RichText } from "@/components/pages/RichText";
import type { LandingPage } from "@/content/landing";

type Block = { type: "p"; text: string } | { type: "ul"; items: string[] };
type Group = { title: string; blocks: Block[] };
type Section = { title: string; lead: Block[]; groups: Group[] };

/** Splits the flat article into sections at each h2, and into groups at each h3 inside them. */
function toSections(article: LandingPage["article"]): Section[] {
  const sections: Section[] = [];
  let blocks: Block[] | undefined;
  for (const b of article) {
    if (b.type === "h2") {
      sections.push({ title: b.text, lead: [], groups: [] });
      blocks = sections[sections.length - 1].lead;
    } else if (b.type === "h3") {
      if (!sections.length) sections.push({ title: "", lead: [], groups: [] });
      const g = { title: b.text, blocks: [] };
      sections[sections.length - 1].groups.push(g);
      blocks = g.blocks;
    } else {
      if (!blocks) {
        sections.push({ title: "", lead: [], groups: [] });
        blocks = sections[0].lead;
      }
      const last = blocks[blocks.length - 1];
      if (b.type === "li") {
        if (last?.type === "ul") last.items.push(b.text);
        else blocks.push({ type: "ul", items: [b.text] });
      } else blocks.push({ type: "p", text: b.text });
    }
  }
  return sections;
}

/** Card icons for groups whose titles carry no number of their own (numbers are never added by us). */
const cardIcons = [
  "M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6M9 11h.01M15 11h.01",
  "M4 5h16v11H4zM8 20h8M12 16v4M8 9h8M8 12h5",
  "M3 20h18M5 20V9h14v11M3 9l9-5 9 5M9 20v-6h6v6",
  "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  "M4 6h13v12H4zM17 10l4-2v8l-4-2M8 10h5",
  "M14 7l3 3M5 19l9.5-9.5a2.5 2.5 0 1 0-3.5-3.5L3 15.5V19h2ZM14 19h7",
];

/** A paragraph the document set entirely in bold: shown as a label or a highlighted note. */
const isBold = (t: string) => /^\*\*[^*]+\*\*$/.test(t);
const unbold = (t: string) => t.replace(/^\*\*|\*\*$/g, "");
const hasList = (blocks: Block[]) => blocks.some((b) => b.type === "ul");

const h2 = "font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[36px]";
const bar = "before:mb-5 before:block before:h-1 before:w-14 before:bg-brand before:content-['']";
const body = "text-[15px] leading-[1.75] md:text-[16px]";
const split = "container-site grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16";

function Ticks({ items, dark = false, wide = false }: { items: string[]; dark?: boolean; wide?: boolean }) {
  return (
    <ul className={wide && items.length > 8 ? "sm:columns-2 sm:gap-x-8 [&>li]:break-inside-avoid" : undefined}>
      {items.map((t) => (
        <li key={t} className={`relative border-b py-3 pl-9 ${body} ${dark ? "border-white/12 text-white/85 [&_strong]:text-white" : "border-line text-muted"}`}>
          <span aria-hidden="true" className="absolute left-0 top-[15px] grid size-5 place-items-center rounded-full bg-brand text-ink">
            <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.8 6.2 5 8.3l4.2-4.6" />
            </svg>
          </span>
          <RichText text={t} />
        </li>
      ))}
    </ul>
  );
}

/** Paragraphs, with all-bold ones as a note (light) or a small label (dark cards). */
function Copy({ blocks, dark = false, wide = false }: { blocks: Block[]; dark?: boolean; wide?: boolean }) {
  return (
    <div className={`space-y-4 ${body} ${dark ? "text-white/75" : "text-muted"}`}>
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <Ticks key={i} items={b.items} dark={dark} wide={wide} />
        ) : isBold(b.text) ? (
          dark ? (
            <p key={i} className="!mt-6 font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-brand">
              {unbold(b.text)}
            </p>
          ) : (
            <p key={i} className="!mt-6 rounded-xl border-l-4 border-brand bg-surface px-5 py-4 font-heading font-semibold text-ink-2">
              {unbold(b.text)}
            </p>
          )
        ) : (
          <p key={i}>
            <RichText text={b.text} />
          </p>
        ),
      )}
    </div>
  );
}

/**
 * The long-form article as designed sections instead of one plain text column:
 * heading beside its copy, dark cards for the grouped services, ticked lists, and a closing quote card.
 * The wording is the page's article, unchanged.
 */
export function ArticleSections({
  article,
  listImage,
  masonryCards = false,
}: {
  article: LandingPage["article"];
  /** Balanced cards: a card with a list, or one left without a partner, takes the full row with its copy in two columns. */
  masonryCards?: boolean;
  /** Photo shown under the heading of the last heading-and-list section. */
  listImage?: { src: string; alt: string; width: number; height: number };
}) {
  const sections = toSections(article);
  const lastList = sections.findLastIndex((s) => hasList(s.lead) && s.groups.length <= 1 && !s.groups.some((g) => hasList(g.blocks)));
  const isCards = (x: Section) => x.groups.length > 1 || x.groups.some((g) => hasList(g.blocks));
  return (
    <>
      {sections.map((s, i) => {
        // Several sub-headed groups, or any group with a list, become cards.
        const cards = isCards(s);
        // A card section straight after another one is drawn light, so two dark bands never run together.
        const light = cards && i > 0 && isCards(sections[i - 1]) && !s.groups.some((g) => hasList(g.blocks));
        const closing = i === sections.length - 1 && i > 0 && !cards && !hasList(s.lead);

        if (cards) {
          // Balanced mode: a card with a list takes the full row, and so does a card left without a partner,
          // so no card is stretched beside a much longer one.
          const wideCards = new Set<number>();
          if (masonryCards) {
            let open = -1; // index of a normal card still waiting for a partner
            s.groups.forEach((g, n) => {
              if (hasList(g.blocks)) {
                if (open >= 0) wideCards.add(open);
                wideCards.add(n);
                open = -1;
              } else open = open >= 0 ? -1 : n;
            });
            if (open >= 0) wideCards.add(open);
          }
          return (
            <section key={i} className={light ? "bg-surface py-16 md:py-24" : "bg-ink py-16 text-white md:py-24"}>
              <div className={`${split} lg:items-center`}>
                <h2 className={`${h2} ${bar} ${light ? "text-ink-2" : ""}`}>{s.title}</h2>
                <Copy blocks={s.lead} dark={!light} />
              </div>
              <div className="container-site mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
                {s.groups.map((g, n) => {
                  const m = g.title.match(/^(\d+)\.\s*(.*)$/);
                  const wide = wideCards.has(n);
                  // In a wide card the copy up to the first list sits under the title and the rest beside it;
                  // with no list, the title sits beside all the copy.
                  const cut = g.blocks.findIndex((b) => b.type === "ul");
                  const head = (
                    <>
                      <span className="grid size-11 place-items-center rounded-[10px] bg-brand font-heading text-[17px] font-bold text-ink" aria-hidden="true">
                        {m ? (
                          m[1].padStart(2, "0")
                        ) : (
                          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d={cardIcons[n % cardIcons.length]} />
                          </svg>
                        )}
                      </span>
                      <h3 className={`mt-5 font-heading text-[20px] font-bold leading-snug tracking-[-0.01em] md:text-[24px] ${light ? "text-ink-2" : ""}`}>
                        {m ? <span className="sr-only">{m[1]}. </span> : null}
                        {m ? m[2] : g.title}
                      </h3>
                    </>
                  );
                  return (
                    <article
                      key={g.title}
                      className={`rounded-2xl p-6 md:p-9 ${light ? "bg-white shadow-[0_6px_22px_-12px_rgba(13,23,29,0.25)]" : "border border-white/10 bg-navy"} ${wide ? "md:col-span-2 md:grid md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-12" : ""}`}
                    >
                      {wide ? (
                        <>
                          <div>
                            {head}
                            {cut > 0 && (
                              <div className="mt-4">
                                <Copy blocks={g.blocks.slice(0, cut)} dark={!light} />
                              </div>
                            )}
                          </div>
                          <div className="mt-4 md:mt-0">
                            <Copy blocks={cut > 0 ? g.blocks.slice(cut) : g.blocks} dark={!light} wide />
                          </div>
                        </>
                      ) : (
                        <>
                          {head}
                          <div className="mt-4">
                            <Copy blocks={g.blocks} dark={!light} />
                          </div>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        }

        if (closing)
          return (
            <section key={i} className="bg-surface py-16 md:py-24">
              <div className="container-site">
                <div className="rounded-2xl border-l-[6px] border-brand bg-white p-6 shadow-[0_6px_22px_-12px_rgba(13,23,29,0.25)] md:p-12">
                  <h2 className={`${h2} text-ink-2`}>{s.title}</h2>
                  <div className="mt-5 max-w-[860px]">
                    <Copy blocks={[...s.lead, ...s.groups.flatMap((g) => g.blocks)]} />
                  </div>
                  <Link
                    href="/contact-us/"
                    className="mt-8 inline-flex h-[50px] items-center gap-2 rounded-lg bg-brand px-6 font-heading text-[15px] font-bold text-ink transition hover:brightness-95"
                  >
                    Get a Free Quote
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
                    </svg>
                  </Link>
                </div>
              </div>
            </section>
          );

        if (hasList(s.lead)) {
          // Copy up to the first list sits beside the heading; the list and anything after it go in the card.
          const cut = s.lead.findIndex((b) => b.type === "ul");
          return (
            <section key={i} className="bg-surface py-16 md:py-24">
              <div className={split}>
                <div className="lg:sticky lg:top-28">
                  <h2 className={`${h2} ${bar} text-ink-2`}>{s.title}</h2>
                  <div className="mt-5">
                    <Copy blocks={s.lead.slice(0, cut)} />
                  </div>
                  {listImage && i === lastList && (
                    <Image
                      src={listImage.src}
                      alt={listImage.alt}
                      width={listImage.width}
                      height={listImage.height}
                      sizes="(min-width: 1024px) 480px, 92vw"
                      quality={85}
                      className="mt-8 h-auto w-full rounded-2xl"
                    />
                  )}
                </div>
                <div className="rounded-2xl bg-white px-6 py-3 shadow-[0_6px_22px_-12px_rgba(13,23,29,0.25)] md:px-8 md:py-4 [&_strong]:text-ink-2 [&_ul:last-child_li:last-child]:border-b-0 [&_ul+p]:pb-3">
                  <Copy blocks={s.lead.slice(cut)} />
                  {s.groups.map((g) => (
                    <div key={g.title} className="border-t border-line py-4">
                      <h3 className="mb-2 font-heading text-[17px] font-bold text-ink-2 md:text-[19px]">{g.title}</h3>
                      <Copy blocks={g.blocks} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={i} className="border-t border-line py-16 first:border-t-0 md:py-24">
            <div className={split}>
              <div className="lg:sticky lg:top-28">
                <h2 className={`${h2} ${bar} text-ink-2`}>{s.title}</h2>
                {s.groups.map((g) => (
                  <h3 key={g.title} className="mt-4 font-heading text-[17px] font-semibold leading-snug text-gold-ink md:text-[19px]">
                    {g.title}
                  </h3>
                ))}
              </div>
              <Copy blocks={[...s.lead, ...s.groups.flatMap((g) => g.blocks)]} />
            </div>
          </section>
        );
      })}
    </>
  );
}
