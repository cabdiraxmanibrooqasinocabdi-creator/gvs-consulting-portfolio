import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { gvsContent } from "@/data/gvsContent";
import { buildStructuredData, getNormalizedBaseUrl } from "@/lib/seo";
import "./globals.css";

const baseUrl = getNormalizedBaseUrl(gvsContent.brand.siteUrl);

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "GVS Consulting — Private Consulting & Executive Advisory",
    template: "%s · GVS Consulting",
  },
  description:
    "Project-based consulting and strategic advisory for entrepreneurs, business owners, and private individuals facing capacity, offer architecture, and operational bottlenecks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName: gvsContent.brand.fullName,
    title: "GVS Consulting — Private Consulting & Executive Advisory",
    description:
      "When demand outpaces capacity, we build the path forward. Traditional strategic judgment paired with modern operational workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GVS Consulting — Private Consulting & Executive Advisory",
    description:
      "Project-based consulting for capacity architecture, offer restructuring, operational bottlenecks, and modern marketing workflows.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = buildStructuredData(gvsContent);

  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/principal-monochrome.jpg"
          fetchPriority="high"
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        <MotionProvider>{children}</MotionProvider>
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
