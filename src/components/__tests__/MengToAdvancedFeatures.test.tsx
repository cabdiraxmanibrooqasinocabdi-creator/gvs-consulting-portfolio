import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import { ChapterHUD } from "@/components/ChapterHUD";
import { DitherInspectionPlate } from "@/components/DitherInspectionPlate";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ScrollScrubbedPassage } from "@/components/ScrollScrubbedPassage";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TopographyReliefCanvas } from "@/components/TopographyReliefCanvas";
import { gvsContent } from "@/data/gvsContent";
import { ApproachSection } from "@/sections/ApproachSection";

const AXE_JSDOM_OPTIONS = {
  rules: {
    "color-contrast": { enabled: false },
  },
};

describe("MengTo/Skills v11 advanced components", () => {
  it("ScrollScrubbedPassage preserves continuous sr-only text and splits Latin words", () => {
    const sample = "Strategic thinking builds lasting advantage.";
    const { container } = render(
      <LanguageProvider>
        <ScrollScrubbedPassage text={sample} quotes as="blockquote" />
      </LanguageProvider>
    );

    const el = container.querySelector("blockquote");
    expect(el).not.toBeNull();
    expect(el?.getAttribute("data-scroll-scrubbed")).toBe("words");
    expect(screen.getByText(`“${sample}”`)).toBeInTheDocument();
  });

  it("ScrollScrubbedPassage keeps Arabic RTL script unbroken", () => {
    const arabic = "التفكير الاستراتيجي والحلول العملية والنمو المستدام.";
    const { container } = render(
      <LanguageProvider>
        <ScrollScrubbedPassage text={arabic} quotes as="blockquote" />
      </LanguageProvider>
    );

    const el = container.querySelector("blockquote");
    expect(el?.getAttribute("data-scroll-scrubbed")).toBe("static");
    expect(screen.getByText(`“${arabic}”`)).toBeInTheDocument();
  });

  it("ChapterHUD renders interactive 01-07 segmented dock with aria-current and zero axe violations", async () => {
    const active = gvsContent.chapters[2]!;
    const { container } = render(
      <SmoothScrollProvider>
        <ChapterHUD
          chapters={gvsContent.chapters}
          activeChapter={active}
          totalChapters={gvsContent.chapters.length}
          descriptor={gvsContent.brand.hudDescriptor}
        />
      </SmoothScrollProvider>
    );

    const nav = screen.getByRole("navigation", {
      name: /section quick navigation/i,
    });
    expect(nav).toBeInTheDocument();

    const activeBtn = screen.getByRole("button", {
      name: new RegExp(`${active.number} ${active.label}`),
    });
    expect(activeBtn).toHaveAttribute("aria-current", "location");

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("DitherInspectionPlate toggles blueprint grid via keyboard/touch sibling button", () => {
    render(
      <DitherInspectionPlate>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/editorial-advisory.jpg" alt="Executive boardroom" />
      </DitherInspectionPlate>
    );

    const toggle = screen.getByRole("button", { name: /blueprint grid/i });
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveTextContent(/photo plate/i);

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("TopographyReliefCanvas mounts cleanly at 0 FPS idle and handles pointerdown in jsdom", () => {
    const { container } = render(<TopographyReliefCanvas />);
    const interactive = container.querySelector("[data-animation-active]");
    expect(interactive).not.toBeNull();
    expect(interactive?.getAttribute("data-animation-active")).toBe("false");

    fireEvent.pointerDown(interactive!, { clientX: 100, clientY: 60 });
    expect(interactive?.getAttribute("data-animation-active")).toBe("true");
  });

  it("ApproachSection renders clickable 5-stage buttons and updates aria-current step", () => {
    render(
      <LanguageProvider>
        <SmoothScrollProvider>
          <ApproachSection approach={gvsContent.approachSection} />
        </SmoothScrollProvider>
      </LanguageProvider>
    );

    const stage1 = screen.getByRole("button", { name: /01.*UNDERSTAND/i });
    const stage3 = screen.getByRole("button", { name: /03.*STRATEGIZE/i });

    expect(stage1).toHaveAttribute("aria-current", "step");
    expect(stage3).not.toHaveAttribute("aria-current");

    fireEvent.click(stage3);
    expect(stage3).toHaveAttribute("aria-current", "step");
    expect(stage1).not.toHaveAttribute("aria-current");
  });
});
