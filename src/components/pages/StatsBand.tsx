import Image from "next/image";
import { whyChoose } from "@/content/home";
import { CountUp } from "@/components/home/Interactive";

/** Dark band with the four company numbers and gold dividers. */
export function StatsBand({
  icons,
  values,
}: {
  icons: string[];
  /** Figures to show instead of the shared counts, without the trailing plus (e.g. "10k"). */
  values?: string[];
}) {
  return (
    <section aria-label="Professional Neon in numbers" className="bg-navy py-12 text-white md:py-14">
      <ul className="container-site grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {whyChoose.stats.map((stat, idx) => (
          <li
            key={stat.label}
            className={`flex flex-col items-center text-center ${idx % 2 ? "border-l-[3px] border-brand" : ""} ${idx === 2 ? "md:border-l-[3px] md:border-brand" : ""}`}
          >
            <Image src={icons[idx]} alt="" width={64} height={64} className="size-12 object-contain md:size-16" />
            <p className="mt-4 font-heading text-[34px] font-bold leading-none md:text-[46px]">
              {values ? (
                // "10k" counts 0 → 10 with the "k" kept; plain figures count without a thousands separator.
                <>
                  <CountUp value={parseInt(values[idx], 10)} always plain />
                  {values[idx].replace(/^\d+/, "")}
                </>
              ) : (
                <CountUp value={stat.value} />
              )}
              <span className="text-brand">+</span>
            </p>
            <p className="mt-3 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
