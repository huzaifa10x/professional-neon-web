import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const defaultImage = { url: "/images/og-image.jpg", width: 1920, height: 800, alt: "Professional Neon Advertising" };

/** Title, description, canonical, Open Graph and Twitter tags for an inner page. */
export function pageMetadata({
  path,
  title,
  description,
  image = defaultImage,
}: {
  path: string;
  /** Full <title>, used as-is (no template). */
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
