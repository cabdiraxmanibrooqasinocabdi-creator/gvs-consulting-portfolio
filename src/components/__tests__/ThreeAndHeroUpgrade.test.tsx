import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import { AdvisoryGlobe3D } from "@/components/AdvisoryGlobe3D";
import { ArchitecturalPointer } from "@/components/ArchitecturalPointer";
import { CapabilitiesRibbon } from "@/components/CapabilitiesRibbon";
import { DualPerspectiveLens } from "@/components/DualPerspectiveLens";
import { FlutedGlassVeil } from "@/components/FlutedGlassVeil";
import { GlslTopographyField3D } from "@/components/GlslTopographyField3D";
import { ItalicSweepScrollText } from "@/components/ItalicSweepScrollText";
import { LanguageProvider } from "@/components/LanguageProvider";
import { gvsContent } from "@/data/gvsContent";
import { SolutionsSection } from "@/sections/SolutionsSection";

const AXE_JSDOM_OPTIONS = {
  rules: {
    "color-contrast": { enabled: false },
  },
};

describe("v13 True Flagship — Custom GLSL 3D, ItalicSweep, Full-Bleed Hero & Unboxed Ledger", () => {
  it("GlslTopographyField3D renders stage telemetry, SVG fallback in jsdom, and passes axe", async () => {
    const { container } = render(
      <GlslTopographyField3D
        stageProgress={0.5}
        activeStageNumber="03"
        activeStageName="STRATEGIZE"
      />
    );

    expect(screen.getByText(/STAGE 03 \/ 05 — STRATEGIZE/i)).toBeInTheDocument();
    const interactive = container.querySelector("[data-animation-active]");
    expect(interactive?.getAttribute("data-animation-active")).toBe("false");

    fireEvent.pointerDown(interactive!, { clientX: 120, clientY: 90 });

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("ItalicSweepScrollText splits Latin words with sr-only copy and preserves unbroken Arabic RTL", () => {
    const enText = "We evaluate from the customer perspective and the leadership perspective.";
    const { container, rerender } = render(
      <LanguageProvider>
        <ItalicSweepScrollText
          as="blockquote"
          quotes
          text={enText}
          emphasisPhrases={["the customer perspective", "the leadership perspective"]}
        />
      </LanguageProvider>
    );

    expect(container.querySelector("blockquote")?.getAttribute("data-italic-sweep")).toBe("words");
    expect(screen.getByText(`“${enText}”`)).toBeInTheDocument();

    const arText = "التفكير الاستراتيجي والحلول العملية والنمو المستدام.";
    rerender(
      <LanguageProvider>
        <ItalicSweepScrollText as="blockquote" quotes text={arText} />
      </LanguageProvider>
    );

    expect(container.querySelector("blockquote")?.getAttribute("data-italic-sweep")).toBe("static");
    expect(screen.getByText(`“${arText}”`)).toBeInTheDocument();
  });

  it("SolutionsSection unboxed ledger switches active architectural practice plates A-D cleanly", async () => {
    const { container } = render(
      <LanguageProvider>
        <SolutionsSection solutions={gvsContent.solutionsSection} />
      </LanguageProvider>
    );

    const practiceBButton = screen.getByRole("button", {
      name: /Systems & Operational Development/i,
    });
    expect(practiceBButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(practiceBButton);
    expect(practiceBButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/PLATE B · SYSTEMS ARCHITECTURE/i)).toBeInTheDocument();

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("AdvisoryGlobe3D, FlutedGlassVeil, ArchitecturalPointer, and CapabilitiesRibbon mount cleanly with zero axe violations", async () => {
    const { container } = render(
      <div>
        <ArchitecturalPointer />
        <FlutedGlassVeil />
        <CapabilitiesRibbon />
        <AdvisoryGlobe3D />
      </div>
    );

    expect(screen.getByText(/ADVISORY CORRIDORS · 3D/i)).toBeInTheDocument();

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("DualPerspectiveLens switches between Customer, Combined, and Leadership viewpoints with zero axe violations", async () => {
    const { container } = render(<DualPerspectiveLens />);

    const customerBtn = screen.getByRole("button", { name: /Customer View/i });
    const combinedBtn = screen.getByRole("button", { name: /Combined Synthesis/i });
    const leadershipBtn = screen.getByRole("button", { name: /Leadership View/i });

    expect(combinedBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(customerBtn);
    expect(customerBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(leadershipBtn);
    expect(leadershipBtn).toHaveAttribute("aria-pressed", "true");

    const slider = screen.getByRole("slider", {
      name: /Balance between customer perspective and leadership perspective/i,
    });
    fireEvent.change(slider, { target: { value: "50" } });
    expect(combinedBtn).toHaveAttribute("aria-pressed", "true");

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });
});
