import { describe, expect, it } from "vitest";
import { gvsContent } from "@/data/gvsContent";
import { validateGvsContent } from "@/lib/validateContent";

describe("gvsContent integrity & anti-fabrication checks", () => {
  it("passes structural and authenticity validation", () => {
    const result = validateGvsContent(gvsContent);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it("defines the exact 6 chapters in canonical order", () => {
    expect(
      gvsContent.chapters.map((c) => `${c.number} — ${c.label}`)
    ).toEqual([
      "01 — OVERVIEW",
      "02 — ENGAGEMENTS",
      "03 — PHILOSOPHY",
      "04 — ADVISORY",
      "05 — PRINCIPAL",
      "06 — CONTACT",
    ]);
  });

  it("keeps illustrative scenarios free of fabricated metrics while providing cover artwork", () => {
    expect(gvsContent.engagementsSection.items).toHaveLength(4);
    for (const item of gvsContent.engagementsSection.items) {
      expect(item.publicationMode).toBe("illustrative_scenario");
      expect(item.metrics).toEqual([]);
      expect(item.coverImage?.src).toMatch(/^\/images\/engagement-0\d-/);
    }
  });

  it("publishes verified principal identity and keeps unverified email/socials hidden", () => {
    expect(gvsContent.principal.isVerified).toBe(true);
    expect(gvsContent.principal.fullName).toBe("Zakaria Mahamud Osman");
    expect(gvsContent.principal.location).toBe("Spånga, Stockholm, Sweden");
    expect(gvsContent.principal.portrait?.src).toBe("/images/principal-monochrome.jpg");
    expect(gvsContent.principal.heroPortrait?.src).toBe("/images/principal-editorial.jpg");
    expect(gvsContent.principal.deskPhoto?.src).toBe("/images/principal-desk.jpg");
    expect(gvsContent.principal.resumeEntries).toHaveLength(4);
    expect(gvsContent.principal.credentials).toHaveLength(4);
    expect(gvsContent.contact.ndaAvailableUponRequest).toBe(true);
    expect(gvsContent.contact.email).toBeUndefined();
    expect(gvsContent.contact.socialLinks).toEqual([]);
  });
});
