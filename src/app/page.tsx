import fs from "node:fs";
import path from "node:path";
import { GvsHomePage } from "@/components/GvsHomePage";
import { gvsContent } from "@/data/gvsContent";
import { isInquiryDeliveryConfigured } from "@/lib/inquiry/delivery";
import { validateGvsContent } from "@/lib/validateContent";

export const dynamic = "force-dynamic";

function publicAssetExists(relativePath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relativePath));
  } catch {
    return false;
  }
}

export default function HomePage() {
  if (process.env.NODE_ENV !== "production") {
    const validation = validateGvsContent(gvsContent);
    if (!validation.valid) {
      throw new Error(
        `Invalid gvsContent configuration:\n${validation.errors.join("\n")}`
      );
    }
  }

  const isDeliveryConfigured = isInquiryDeliveryConfigured();
  const hasPortraitVideo = publicAssetExists("videos/hero-portrait.mp4");
  const hasHotelVideo = publicAssetExists("videos/hotel-macro.mp4");
  const hasTransportVideo = publicAssetExists("videos/transport-cinema.mp4");

  return (
    <GvsHomePage
      content={gvsContent}
      isDeliveryConfigured={isDeliveryConfigured}
      hasPortraitVideo={hasPortraitVideo}
      hasHotelVideo={hasHotelVideo}
      hasTransportVideo={hasTransportVideo}
    />
  );
}
