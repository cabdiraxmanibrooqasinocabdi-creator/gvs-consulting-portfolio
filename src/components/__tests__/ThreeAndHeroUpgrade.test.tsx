import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import { AdvisoryGlobe3D } from "@/components/AdvisoryGlobe3D";
import { ArchitecturalMonolith3D } from "@/components/ArchitecturalMonolith3D";
import { CapabilitiesRibbon } from "@/components/CapabilitiesRibbon";
import {
  Practice3DProvider,
  Practice3DViewport,
} from "@/components/Practice3DSculptures";

const AXE_JSDOM_OPTIONS = {
  rules: {
    "color-contrast": { enabled: false },
  },
};

describe("v12 Architectural 3D & Split Hero upgrade", () => {
  it("ArchitecturalMonolith3D renders view presets, updates aria-pressed, and passes axe", async () => {
    const { container } = render(<ArchitecturalMonolith3D />);

    const perspective = screen.getByRole("button", { name: /PERSPECTIVE/i });
    const elevation = screen.getByRole("button", { name: /ELEVATION/i });
    const axo = screen.getByRole("button", { name: /AXONOMETRIC/i });

    expect(perspective).toHaveAttribute("aria-pressed", "true");
    expect(elevation).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(elevation);
    expect(elevation).toHaveAttribute("aria-pressed", "true");
    expect(perspective).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(axo);
    expect(axo).toHaveAttribute("aria-pressed", "true");

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("Practice3DProvider renders all 4 architectural instruments and handles 90-degree rotation", async () => {
    const { container } = render(
      <Practice3DProvider>
        <Practice3DViewport variant="A" code="STRATEGY" />
        <Practice3DViewport variant="B" code="OPERATIONS" />
        <Practice3DViewport variant="C" code="DIAGNOSTICS" />
        <Practice3DViewport variant="D" code="PRIVATE" />
      </Practice3DProvider>
    );

    const rotateA = screen.getByRole("button", {
      name: /Rotate Practice A 3D model 90 degrees/i,
    });
    const rotateD = screen.getByRole("button", {
      name: /Rotate Practice D 3D model 90 degrees/i,
    });

    fireEvent.click(rotateA);
    fireEvent.click(rotateD);

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });

  it("AdvisoryGlobe3D and CapabilitiesRibbon mount cleanly with zero axe violations", async () => {
    const { container } = render(
      <div>
        <CapabilitiesRibbon />
        <AdvisoryGlobe3D />
      </div>
    );

    expect(screen.getByText(/ADVISORY CORRIDORS · 3D/i)).toBeInTheDocument();

    const results = await axe(container, AXE_JSDOM_OPTIONS);
    expect(results.violations).toEqual([]);
  });
});
