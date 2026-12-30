import Image from "next/image";
import Link from "next/link";

/** The three cards the live portfolio pages show under the text. */
const related = [
  { title: "PVC Fence", href: "/portfolio/pvc-fence/", image: "/images/pages/card-pvc-fence.webp", icon: "fence" },
  { title: "Audio Visual", href: "/portfolio/audio-visual/", image: "/images/pages/card-audio-visual.webp", icon: "sound" },
  { title: "Fencing Hoardings", href: "/portfolio/fencing-hoardings/", image: "/images/pages/card-hoarding.webp", icon: "billboard" },
];

export function RelatedWork() {
  return (
    <section className="container-site max-w-[1000px] pb-16 md:pb-24" aria-label="More of our work">
      <ul className="grid gap-6 sm:grid-cols-3">
        {related.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="group block overflow-hidden rounded-2xl border-2 border-line bg-white p-1.5 transition hover:border-brand">
              <div className="relative aspect-[4/2.2] overflow-hidden rounded-xl">
                <Image
                  src={r.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 320px, 92vw"
                  quality={85}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="relative -mt-7 ml-2 grid size-14 place-items-center rounded-lg bg-brand shadow-md">
                <Image src={`/images/icons/pages/${r.icon}.webp`} alt="" width={36} height={36} className="size-9 object-contain" />
              </span>
              <div className="px-2 pb-3 pt-3">
                {/* h3, as on the live pages */}
                <h3 className="font-heading text-[20px] font-bold text-ink md:text-[22px]">{r.title}</h3>
                <span className="mt-1 inline-flex items-center gap-2 text-[14px] font-bold text-gold-ink">
                  Read More
                  <svg viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
                  </svg>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
