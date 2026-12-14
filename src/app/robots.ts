import type { MetadataRoute } from "next";
import { gvsContent } from "@/data/gvsContent";
import { getNormalizedBaseUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getNormalizedBaseUrl(gvsContent.brand.siteUrl);
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
