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

/** A paragraph the document set entirely in bold: shown as a label or a highlighted note. */
const isBold = (t: string) => /^\*\*[^*]+\*\*$/.test(t);
const unbold = (t: string) => t.replace(/^\*\*|\*\*$/g, "");
const hasList = (blocks: Block[]) => blocks.some((b) => b.type === "ul");

const h2 = "font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[36px]";
const bar = "before:mb-5 before:block before:h-1 before:w-14 before:bg-brand before:content-['']";
const body = "text-[15px] leading-[1.75] md:text-[16px]";
const split = "container-site grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16";

function Ticks({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul>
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
function Copy({ blocks, dark = false }: { blocks: Block[]; dark?: boolean }) {
  return (
    <div className={`space-y-4 ${body} ${dark ? "text-white/75" : "text-muted"}`}>
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <Ticks key={i} items={b.items} dark={dark} />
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
export function ArticleSections({ article }: { article: LandingPage["article"] }) {
  const sections = toSections(article);
  return (
    <>
      {sections.map((s, i) => {
        const cards = s.groups.some((g) => hasList(g.blocks));
        const closing = i === sections.length - 1 && i > 0 && !cards && !hasList(s.lead);

        if (cards)
          return (
            <section key={i} className="bg-ink py-16 text-white md:py-24">
              <div className={`${split} lg:items-center`}>
                <h2 className={`${h2} ${bar}`}>{s.title}</h2>
                <Copy blocks={s.lead} dark />
              </div>
              <div className="container-site mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
                {s.groups.map((g, n) => {
                  const m = g.title.match(/^(\d+)\.\s*(.*)$/);
                  return (
                    <article key={g.title} className="rounded-2xl border border-white/10 bg-navy p-6 md:p-9">
                      <span className="grid size-11 place-items-center rounded-[10px] bg-brand font-heading text-[17px] font-bold text-ink" aria-hidden="true">
                        {String(m ? m[1] : n + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-5 font-heading text-[20px] font-bold leading-snug tracking-[-0.01em] md:text-[24px]">
                        {m ? <span className="sr-only">{m[1]}. </span> : null}
                        {m ? m[2] : g.title}
                      </h3>
                      <div className="mt-4">
                        <Copy blocks={g.blocks} dark />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );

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

        if (hasList(s.lead))
          return (
            <section key={i} className="bg-surface py-16 md:py-24">
              <div className={split}>
                <div className="lg:sticky lg:top-28">
                  <h2 className={`${h2} ${bar} text-ink-2`}>{s.title}</h2>
                  <div className="mt-5">
                    <Copy blocks={s.lead.filter((b) => b.type === "p")} />
                  </div>
                </div>
                <div className="rounded-2xl bg-white px-6 py-3 shadow-[0_6px_22px_-12px_rgba(13,23,29,0.25)] md:px-8 md:py-4 [&_li:last-child]:border-b-0 [&_strong]:text-ink-2">
                  {s.lead
                    .filter((b) => b.type === "ul")
                    .map((b, n) => (
                      <Ticks key={n} items={b.items} />
                    ))}
                </div>
              </div>
            </section>
          );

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
