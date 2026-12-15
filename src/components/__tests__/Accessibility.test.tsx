import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import { GvsHomePage } from "@/components/GvsHomePage";
import { SolutionDrawer } from "@/components/SolutionDrawer";
import { gvsContent } from "@/data/gvsContent";
import { INTRO_STORAGE_KEY } from "@/hooks/useIntroChoreography";

const AXE_JSDOM_OPTIONS = {
  rules: {
    // jsdom lacks layout/CSS painting for computed contrast; verified in live browser QA
    "color-contrast": { enabled: false },
  },
};

describe("WCAG 2.2 AA accessibility audit", () => {
  it("renders the full 7-chapter GVS Consulting homepage without axe violations", async () => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");

    const { container } = render(
      <GvsHomePage content={gvsContent} isDeliveryConfigured={false} />
    );

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  }, 20_000);

  it("renders the interactive SolutionDrawer without axe violations", async () => {
    const { container } = render(
      <SolutionDrawer
        category={gvsContent.solutionsSection.categories[0]!}
        totalCount={4}
        onClose={() => {}}
        onNext={() => {}}
        onPrevious={() => {}}
      />
    );

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  }, 15_000);
});
