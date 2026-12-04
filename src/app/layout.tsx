import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import { TopBar, ServiceBar } from "@/components/layout/Bars";
import { Header } from "@/components/layout/Header";
import { Footer, WhatsAppButton } from "@/components/layout/Footer";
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
    default: "Signage Companies in Sharjah | Signage Suppliers in Dubai",
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0d171d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${manrope.variable} ${archivo.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <ServiceBar />
        <main id="content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
