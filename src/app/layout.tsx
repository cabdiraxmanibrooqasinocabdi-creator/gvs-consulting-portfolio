import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { gvsContent } from "@/data/gvsContent";
import { buildStructuredData, getNormalizedBaseUrl } from "@/lib/seo";
import "./globals.css";

const baseUrl = getNormalizedBaseUrl(gvsContent.brand.siteUrl);

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "GVS Consulting — Business Advisory, Strategic Growth & Operational Development",
    template: "%s · GVS Consulting",
  },
  description:
    "Independent business advisory and consulting firm helping founders, executives, private clients, and investment organizations solve complex challenges, improve operations, and unlock sustainable growth.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName: gvsContent.brand.fullName,
    title: "GVS Consulting — Business Advisory, Strategic Growth & Operational Development",
    description:
      "Strategic Thinking. Practical Solutions. Sustainable Growth. Independent advisory led by Zakaria Osman (Founder & CEO) and Ayub Mumin (Co-Founder & COO).",
  },
  twitter: {
    card: "summary_large_image",
    title: "GVS Consulting — Business Advisory, Strategic Growth & Operational Development",
    description:
      "Independent business advisory across strategic growth, systems & operational development, problem solving, and private client mandates.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F6F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = buildStructuredData(gvsContent);

  return (
    <html lang="en" dir="ltr">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-atrium.jpg"
          fetchPriority="high"
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}
