import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { PageBanner } from "@/components/pages/PageBanner";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/our-clients/";
const title = "Our Clients | Brands We Work With | Professional Neon";
const description =
  "Leading brands that trust Professional Neon for signage, site hoardings, exhibition stands and event production in Dubai, Sharjah and across the UAE.";

export const metadata = pageMetadata({ path, title, description });

const crumbs = breadcrumbTrail(path);

/** Client logos in public/images/our-clients, in the same order as the live page. */
const logos = [
  "1Client-Logos-2_jpg_21.jpg",
  "2Client-Logos-2_jpg_22.jpg",
  "3Client-Logos-2_jpg_28.jpg",
  "4Client-Logos-2_jpg_29.jpg",
  "5Client-Logos-2_jpg_30.jpg",
  "6Client-Logos-2_jpg_31.jpg",
  "7Client-Logos-2_jpg_32.jpg",
  "8Client-Logos-2_jpg_03.jpg",
  "9Client-Logos-2_jpg_05.jpg",
  "22Client-Logos-2_jpg_09.jpg",
  "22Client-Logos-2_jpg_11.jpg",
  "23Client-Logos-2_jpg_18.jpg",
  "43Client-Logos-2_jpg_19.jpg",
  "99Client-Logos-2_jpg_07.jpg",
  "Client-Logos-2_jpg_03.jpg",
  "Client-Logos-2_jpg_05.jpg",
  "Client-Logos-2_jpg_07.jpg",
  "Client-Logos-2_jpg_09.jpg",
  "Client-Logos-2_jpg_11.jpg",
  "Client-Logos-2_jpg_17.jpg",
  "Client-Logos-2_jpg_18.jpg",
  "Client-Logos-2_jpg_19.jpg",
  "Client-Logos-2_jpg_20.jpg",
  "Client-Logos-2_jpg_21.jpg",
  "Client-Logos-2_jpg_22.jpg",
  "Client-Logos-2_jpg_28.jpg",
  "Client-Logos-2_jpg_29.jpg",
  "Client-Logos-2_jpg_30.jpg",
  "Client-Logos-2_jpg_31.jpg",
  "Client-Logos-2_jpg_32.jpg",
  "Client-Logos-2_jpg_38.jpg",
  "Client-Logos-2_jpg_39.jpg",
  "Client-Logos-2_jpg_40.jpg",
  "Client-Logos-2_jpg_41.jpg",
  "Client-Logos-2_jpg_42.jpg",
  "Client-Logos-43_jpg_03.jpg",
  "Client-Logos-43_jpg_05.jpg",
  "Client-Logos-43_jpg_07.jpg",
  "Client-Logos-43_jpg_09.jpg",
  "Client-Logos-43_jpg_11.jpg",
  "Client-Logos-43_jpg_18.jpg",
  "Client-Logos-43_jpg_19.jpg",
  "Client-Logos-43_jpg_20.jpg",
  "Client-Logos-43_jpg_21.jpg",
  "Client-Logos-43_jpg_22.jpg",
  "Client-Logos-43_jpg_28.jpg",
  "Client-Logos-43_jpg_29.jpg",
  "Client-Logos-43_jpg_30.jpg",
  "Client-Logos-43_jpg_31.jpg",
  "Client-Logos-43_jpg_32.jpg",
  "Client-Logos-43_jpg_38.jpg",
  "Client-Logos-43_jpg_39.jpg",
  "Client-Logos-43_jpg_40.jpg",
  "Client-Logos-43_jpg_41.jpg",
  "Client-Logos-43_jpg_42.jpg",
];

export default function OurClientsPage() {
  return (
    <>
      <JsonLd data={pageGraph({ path, title, description })} />
      <BreadcrumbSchema path={path} />
      {/* The live page has no h1, so the banner title is the h1 here. */}
      <PageBanner image="/images/pages/clients-banner-panels.webp" focusClass="object-[36%_center]" title="Our Clients" titleAs="h1" crumbs={crumbs} />

      <section className="bg-surface py-16 md:py-24" aria-label="Client logos">
        <ul className="container-site grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-6">
          {logos.map((file, i) => (
            <li
              key={file}
              className="group flex min-h-[120px] items-center justify-center rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(13,23,29,0.35)] lg:p-6"
            >
              <Image
                src={`/images/our-clients/${file}`}
                alt={`Professional Neon client logo ${i + 1}`}
                width={293}
                height={181}
                sizes="(min-width: 1024px) 190px, (min-width: 640px) 28vw, 42vw"
                className="h-auto w-full max-w-[180px] object-contain transition duration-300 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
