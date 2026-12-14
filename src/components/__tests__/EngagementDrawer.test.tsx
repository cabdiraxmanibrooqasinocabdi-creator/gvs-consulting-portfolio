import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EngagementSection } from "@/sections/EngagementSection";
import { gvsContent } from "@/data/gvsContent";

describe("EngagementSection & EngagementDrawer", () => {
  it("opens case study drawer, navigates to next engagement, and closes on Escape", async () => {
    const user = userEvent.setup();

    render(
      <EngagementSection
        title={gvsContent.engagementsSection.title}
        intro={gvsContent.engagementsSection.intro}
        illustrativeDisclosure={
          gvsContent.engagementsSection.illustrativeDisclosure
        }
        items={gvsContent.engagementsSection.items}
      />
    );

    const firstInspect = screen.getByRole("button", {
      name: /Inspect CASE 01 \/ 04/i,
    });
    await user.click(firstInspect);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveTextContent("CASE 01 / 04");
    expect(dialog).toHaveTextContent(/ILLUSTRATIVE SCENARIO/i);

    await user.click(screen.getByRole("button", { name: /Next Engagement/i }));
    expect(screen.getByRole("dialog")).toHaveTextContent("CASE 02 / 04");

    // ArrowLeft wraps smoothly back to 01 and then to 04
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog")).toHaveTextContent("CASE 01 / 04");

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog")).toHaveTextContent("CASE 04 / 04");

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog")).toHaveTextContent("CASE 01 / 04");

    await user.keyboard("{Escape}");
    await vi.waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
