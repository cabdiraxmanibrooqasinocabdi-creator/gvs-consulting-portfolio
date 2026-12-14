import { GvsHomePage } from "@/components/GvsHomePage";
import { gvsContent } from "@/data/gvsContent";
import { isInquiryDeliveryConfigured } from "@/lib/inquiry/delivery";
import { validateGvsContent } from "@/lib/validateContent";

export const dynamic = "force-dynamic";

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

  return (
    <GvsHomePage
      content={gvsContent}
      isDeliveryConfigured={isDeliveryConfigured}
    />
  );
}
