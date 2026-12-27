import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BRAND, DOMAIN_LIVE } from "@/config/brand";
import "./globals.css";

const sans = localFont({ src: "../fonts/dm-sans-latin-opsz-normal.woff2", weight: "100 1000", variable: "--font-sans", fallback: ["system-ui", "sans-serif"] });

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: { default: `${BRAND.name}: ${BRAND.tagline}`, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  robots: DOMAIN_LIVE ? undefined : { index: false, follow: false },
  openGraph: { type: "website", siteName: BRAND.name, title: `${BRAND.name}: ${BRAND.tagline}`, description: BRAND.description, url: "/", locale: "en_GB" },
  twitter: { card: "summary_large_image", ...(BRAND.xHandle ? { site: BRAND.xHandle } : {}) },
};
export const viewport: Viewport = { themeColor: "#061430", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
