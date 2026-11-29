/**
 * Signal (2026-11, see DESIGN.md). Funnel Display sets headings, Funnel Sans
 * sets everything people read, with tabular figures for numbers.
 */
import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { DialogHost } from "@/components/dialog/DialogHost";
import { EmailCapture } from "@/components/capture/EmailCapture";
import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { publicEnv } from "@/lib/env";

const display = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: [
    { color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const plausible = publicEnv.analytics.plausibleDomain;
  const gaId = publicEnv.analytics.gaId;

  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body className="min-h-screen font-sans antialiased" suppressHydrationWarning>
        <script id="ld-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        {plausible && (
          <Script
            defer
            data-domain={plausible}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}

        <a
          href="#main"
          className="sr-only rounded-sm bg-brand px-4 py-3 focus:min-h-[44px] focus:items-center text-sm font-semibold text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveal />
        <DialogHost />
        {/* Timed email sign-up (decision 37). Renders nothing until the
            visitor has engaged; the card itself loads on demand. */}
        <EmailCapture />
      </body>
    </html>
  );
}
