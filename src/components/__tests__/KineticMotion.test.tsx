import { MotionConfig } from "framer-motion";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AmbientGoldStage } from "@/components/AmbientGoldStage";
import { CurtainImage } from "@/components/CurtainImage";
import { GoldSparkCanvas } from "@/components/GoldSparkCanvas";
import { KineticMarquee } from "@/components/KineticMarquee";
import { MagneticButton } from "@/components/MagneticButton";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { TextRoll } from "@/components/TextRoll";
import { TiltGlarePlate } from "@/components/TiltGlarePlate";

describe("v5 Kinetic Motion & 3D Primitives", () => {
  it("renders TextRoll with a single screen-reader string and aria-hidden split-flap glyphs", () => {
    const { container } = render(<TextRoll text="Private Inquiry" />);
    expect(screen.getByText("Private Inquiry")).toHaveClass("sr-only");
    const swap = container.querySelector(".gvs-swap");
    expect(swap).toHaveAttribute("aria-hidden", "true");
    expect(swap?.querySelectorAll(".gvs-swap-char").length).toBe(
      "Private Inquiry".length
    );
  });

  it("renders MaskedSplitHeadline with splitBy='chars' while exposing one clean accessible heading", () => {
    const { container } = render(
      <MaskedSplitHeadline
        as="h1"
        lines={["GVS", "CONSULTING"]}
        accentWord="CONSULTING"
        splitBy="chars"
        immediate
      />
    );

    const heading = screen.getByRole("heading", { name: "GVS CONSULTING" });
    expect(heading).toBeInTheDocument();
    expect(heading.querySelector('[aria-hidden="true"]')).not.toBeNull();
    expect(container.querySelector(".sr-only")).toHaveTextContent(
      "GVS CONSULTING"
    );
  });

  it("mounts magnetic buttons, 3D tilt glare, curtain image, marquee, and canvas layers safely in jsdom and reduced motion", () => {
    render(
      <MotionConfig reducedMotion="always">
        <AmbientGoldStage />
        <GoldSparkCanvas />
        <MagneticButton>
          <button type="button">Request Consultation</button>
        </MagneticButton>
        <TiltGlarePlate>
          <CurtainImage>
            <div>Mandate Plate</div>
          </CurtainImage>
        </TiltGlarePlate>
        <KineticMarquee items={["CAPACITY", "DISCRETION"]} />
      </MotionConfig>
    );

    expect(
      screen.getByRole("button", { name: "Request Consultation" })
    ).toBeInTheDocument();
    expect(screen.getByText("Mandate Plate")).toBeInTheDocument();
    expect(screen.getAllByText("CAPACITY").length).toBeGreaterThanOrEqual(1);
  });
});
