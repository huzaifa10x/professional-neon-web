import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import { TopBar } from "@/components/layout/Bars";
import { Header } from "@/components/layout/Header";
import { Footer, WhatsAppButton } from "@/components/layout/Footer";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/layout/Analytics";
import { LANGUAGE } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Signage Company in Sharjah & Dubai | Professional Neon",
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
  // Google Search Console HTML-tag verification: set the token from Search Console here.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0d171d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={LANGUAGE} className={`${manrope.variable} ${archivo.variable}`}>
      <body>
        <GoogleTagManagerNoScript />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <GoogleTagManager />
      </body>
    </html>
  );
}
