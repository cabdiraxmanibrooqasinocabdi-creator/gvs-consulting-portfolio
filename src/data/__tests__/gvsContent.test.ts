import { describe, expect, it } from "vitest";
import { gvsContent } from "@/data/gvsContent";
import { LOCALIZED_CONTENT } from "@/data/gvsTranslations";
import { buildStructuredData } from "@/lib/seo";
import { validateGvsContent } from "@/lib/validateContent";

describe("gvsContent & multilingual institutional configuration", () => {
  it("passes structural and authenticity validation across all 4 locales", () => {
    for (const locale of ["en", "sv", "nl", "ar"] as const) {
      const result = validateGvsContent(LOCALIZED_CONTENT[locale]);
      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
    }
  });

  it("defines the exact 7 canonical chapters", () => {
    expect(gvsContent.chapters.map((c) => `${c.number}-${c.id}`)).toEqual([
      "01-overview",
      "02-about",
      "03-solutions",
      "04-approach",
      "05-industries",
      "06-leadership",
      "07-contact",
    ]);
  });

  it("positions GVS as an industry-agnostic broad advisory firm across Core Services A-D and 5 Approach stages", () => {
    expect(gvsContent.hero.headlinePrimary).toBe(
      "Strategic Thinking. Practical Solutions."
    );
    expect(gvsContent.hero.headlineAccent).toBe("Sustainable Growth.");

    expect(gvsContent.solutionsSection.categories).toHaveLength(4);
    expect(
      gvsContent.solutionsSection.categories.map((cat) => cat.letter)
    ).toEqual(["A", "B", "C", "D"]);
    expect(
      gvsContent.solutionsSection.categories[3]?.regulatoryNote
    ).toMatch(/not a regulated financial investment adviser/i);

    expect(gvsContent.approachSection.stages.map((s) => s.name)).toEqual([
      "UNDERSTAND",
      "ANALYZE",
      "STRATEGIZE",
      "EXECUTE",
      "EVALUATE & DEVELOP",
    ]);

    expect(gvsContent.industriesSection.items).toHaveLength(7);
    expect(gvsContent.contact.welcomedClients).toHaveLength(8);
  });

  it("presents verified leadership and official contact email across locales and structured data", () => {
    expect(gvsContent.leadershipSection.executives).toEqual([
      expect.objectContaining({ name: "Zakaria Osman", role: "Founder & CEO" }),
      expect.objectContaining({ name: "Ayub Mumin", role: "Co-Founder & COO" }),
    ]);

    for (const locale of ["en", "sv", "nl", "ar"] as const) {
      expect(LOCALIZED_CONTENT[locale].contact.email).toEqual(
        expect.objectContaining({
          address: "Grandvisionstrategy@gmail.com",
          isVerifiedBusinessEmail: true,
        })
      );
    }

    const structured = buildStructuredData(gvsContent) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const orgNode = structured["@graph"].find(
      (n) => n["@type"] === "Organization"
    );
    expect(orgNode?.email).toBe("Grandvisionstrategy@gmail.com");
    expect(gvsContent.contact.socialLinks).toEqual([]);
  });
});
