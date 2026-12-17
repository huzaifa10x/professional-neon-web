import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, PageBanner } from "@/components/pages/PageBanner";
import { RelatedWork } from "@/components/pages/RelatedWork";
import { SITE_URL } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/portfolios/video/";
const title = "Event Production Videos | Professional Neon";
const description =
  "Watch Professional Neon at work: event production in Dubai and Sharjah, from concepts and site plans to custom scenery, sound, lighting and LED.";
const videoSrc = "/wp-content/uploads/2022/10/Event-Setup.mp4";
const poster = "/images/home/video-event-setup.webp";

export const metadata = pageMetadata({ path, title, description });

const crumbs = breadcrumbTrail(path);

const text =
  "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision.";

export default function VideoPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title,
          description,
          extra: [
            {
              "@type": "VideoObject",
              "@id": `${SITE_URL}${path}#video`,
              name: "Event Setup – Professional Neon",
              description,
              thumbnailUrl: `${SITE_URL}${poster}`,
              contentUrl: videoSrc,
              uploadDate: "2022-10-01",
            },
          ],
        })}
      />
      <BreadcrumbSchema path={path} />
      <PageBanner image="/images/pages/portfolio-stage.webp" photo eyebrow="Video" title="Event Production Videos" titleAs="h1" crumbs={crumbs} />

      <section className="mx-auto max-w-[1000px] px-5 pt-14 md:px-8 md:pt-20">
        <video
          controls
          preload="none"
          poster={poster}
          className="aspect-video w-full rounded-2xl bg-ink shadow-[0_18px_30px_-18px_rgba(13,23,29,0.55)]"
        >
          <source src={videoSrc} type="video/mp4" />
          <a href={videoSrc}>Download the Event Setup video</a>
        </video>
      </section>

      <section className="container-site max-w-[1000px] py-14 md:py-20">
        {/* The live page's h1 is this "Portfolio" label. */}
        <Eyebrow as="p" className="!text-brand-dark after:h-[3px] after:max-w-[540px] after:flex-1 after:bg-brand/70 md:!text-[22px]">
          Portfolio
        </Eyebrow>
        <h2 className="mt-4 font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.01em] text-ink md:text-[38px]">
          Professional Neon is more than just a production company
        </h2>
        <p className="mt-6 text-[15.5px] leading-[1.75] text-ink-2/80 md:text-[17px]">{text}</p>
      </section>

      <RelatedWork />
    </>
  );
}
