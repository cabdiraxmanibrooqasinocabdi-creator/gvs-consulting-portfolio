import { describe, expect, it } from "vitest";
import { gvsContent } from "@/data/gvsContent";
import { LOCALIZED_CONTENT } from "@/data/gvsTranslations";
import { validateGvsContent } from "@/lib/validateContent";

describe("gvsContent & multilingual configuration", () => {
  it("passes structural and authenticity validation across all 4 locales", () => {
    for (const locale of ["en", "sv", "nl", "ar"] as const) {
      const result = validateGvsContent(LOCALIZED_CONTENT[locale]);
      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
    }
  });

  it("defines the exact 6 canonical chapters", () => {
    expect(gvsContent.chapters.map((c) => `${c.number}-${c.id}`)).toEqual([
      "01-overview",
      "02-engagements",
      "03-philosophy",
      "04-advisory",
      "05-principal",
      "06-contact",
    ]);
  });

  it("publishes tactile editorial plates & live software schematic across the 4 practice areas", () => {
    expect(gvsContent.engagementsSection.items).toHaveLength(4);
    for (const item of gvsContent.engagementsSection.items) {
      expect(item.publicationMode).toBe("illustrative_scenario");
      expect(item.metrics).toEqual([]);
      if (item.plateType === "software-systems") {
        expect(item.coverImage).toBeUndefined();
      } else {
        expect(item.coverImage?.src).toMatch(/^\/images\/editorial-[a-z]+\.jpg$/);
      }
    }
  });

  it("presents Zakaria Osman as Partner & Lead Consultant with zero portraits, personal life details, or credentials", () => {
    expect(gvsContent.principal.isVerified).toBe(true);
    expect(gvsContent.principal.fullName).toBe("Zakaria Osman");
    expect(gvsContent.principal.roleTitle).toBe("Partner & Lead Consultant");
    expect(gvsContent.principal.location).toBeUndefined();
    expect(gvsContent.principal.portrait).toBeUndefined();
    expect(gvsContent.principal.heroPortrait).toBeUndefined();
    expect(gvsContent.principal.deskPhoto).toBeUndefined();
    expect(gvsContent.principal.credentials).toEqual([]);
    expect(gvsContent.principal.resumeEntries).toHaveLength(4);
    expect(
      gvsContent.principal.resumeEntries.some((entry) =>
        /Hotel/i.test(entry.role)
      )
    ).toBe(true);
    expect(
      gvsContent.principal.resumeEntries.some((entry) =>
        /Transport/i.test(entry.role)
      )
    ).toBe(true);
    expect(
      gvsContent.principal.resumeEntries.some((entry) =>
        /Software|Systems|Websites|Apps/i.test(entry.role)
      )
    ).toBe(true);
    expect(gvsContent.contact.email).toBeUndefined();
    expect(gvsContent.contact.socialLinks).toEqual([]);
  });
});
