import { describe, expect, it } from "vitest";
import {
  inquiryPayloadSchema,
  sanitizeTextInput,
  validateAntiSpamSignals,
} from "@/lib/inquiry/schema";

describe("inquiry schema & sanitization", () => {
  it("strips control characters and HTML angle brackets", () => {
    expect(sanitizeTextInput("Jane <script>alert(1)</script> Doe\u0007")).toBe(
      "Jane scriptalert(1)/script Doe"
    );
    expect(
      sanitizeTextInput("Line 1\r\n\r\n\r\nLine 2\t\t<b>test</b>", {
        allowNewlines: true,
      })
    ).toBe("Line 1\n\nLine 2 btest/b");
  });

  it("accepts a valid inquiry payload", () => {
    const result = inquiryPayloadSchema.safeParse({
      fullName: "Alexandra Vance",
      email: "  Alex@Company.com ",
      organization: "Vance Holdings",
      bottleneck: "Demand exceeds current capacity",
      message:
        "Inbound client demand has outpaced our senior delivery bandwidth for two consecutive quarters.",
      privacyAccepted: true,
      website: "",
      formStartedAt: Date.now() - 10_000,
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("alex@company.com");
      expect(result.data.fullName).toBe("Alexandra Vance");
    }
  });

  it("rejects invalid email, short message, and unaccepted privacy notice", () => {
    const result = inquiryPayloadSchema.safeParse({
      fullName: "A",
      email: "not-an-email",
      organization: "",
      bottleneck: "Demand exceeds current capacity",
      message: "Too short",
      privacyAccepted: false,
      website: "",
      formStartedAt: Date.now() - 10_000,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((i) => i.path[0]);
      expect(paths).toContain("fullName");
      expect(paths).toContain("email");
      expect(paths).toContain("organization");
      expect(paths).toContain("message");
      expect(paths).toContain("privacyAccepted");
    }
  });

  it("rejects honeypot-filled or impossibly fast submissions", () => {
    const now = 1_700_000_000_000;
    expect(
      validateAntiSpamSignals(
        { website: "https://spam.example", formStartedAt: now - 10_000 },
        now
      ).ok
    ).toBe(false);

    expect(
      validateAntiSpamSignals({ website: "", formStartedAt: now - 300 }, now).ok
    ).toBe(false);

    expect(
      validateAntiSpamSignals({ website: "", formStartedAt: now - 5000 }, now).ok
    ).toBe(true);
  });
});
