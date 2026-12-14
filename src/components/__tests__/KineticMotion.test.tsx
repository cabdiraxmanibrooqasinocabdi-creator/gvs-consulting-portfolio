import { MotionConfig } from "framer-motion";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CurtainImage } from "@/components/CurtainImage";
import { DotMatrixWordmark } from "@/components/DotMatrixWordmark";
import { KineticMarquee } from "@/components/KineticMarquee";
import { MagneticButton } from "@/components/MagneticButton";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { TextRoll } from "@/components/TextRoll";
import { TiltGlarePlate } from "@/components/TiltGlarePlate";

describe("v6 Kinetic Motion & Multilingual Safeguards", () => {
  it("renders TextRoll with split-flap characters on Latin text and unbroken ligatures on Arabic text", () => {
    const { container } = render(<TextRoll text="Get in Touch" />);
    expect(screen.getByText("Get in Touch")).toHaveClass("sr-only");
    const swap = container.querySelector(".gvs-swap");
    expect(swap).toHaveAttribute("aria-hidden", "true");
    expect(swap?.querySelectorAll(".gvs-swap-char").length).toBe(
      "Get in Touch".length
    );

    const arabic = render(<TextRoll text="تواصل معنا" />);
    expect(arabic.container.querySelector(".gvs-swap-char")).toBeNull();
    expect(arabic.getByText("تواصل معنا")).toBeInTheDocument();
  });

  it("renders MaskedSplitHeadline cleanly in jsdom", () => {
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

  it("mounts magnetic buttons, tilt plate, curtain image, marquee, and dot-matrix wordmark cleanly", () => {
    render(
      <MotionConfig reducedMotion="always">
        <MagneticButton>
          <button type="button">Start Conversation</button>
        </MagneticButton>
        <TiltGlarePlate>
          <CurtainImage>
            <div>Focus Plate</div>
          </CurtainImage>
        </TiltGlarePlate>
        <KineticMarquee items={["HOTEL ADVISORY", "SOFTWARE SYSTEMS"]} />
        <DotMatrixWordmark text="GVS CONSULTING" />
      </MotionConfig>
    );

    expect(
      screen.getByRole("button", { name: "Start Conversation" })
    ).toBeInTheDocument();
    expect(screen.getByText("Focus Plate")).toBeInTheDocument();
    expect(screen.getAllByText("HOTEL ADVISORY").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("GVS CONSULTING")).toHaveClass("sr-only");
  });
});
