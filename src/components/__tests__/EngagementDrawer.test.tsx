import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EngagementSection } from "@/sections/EngagementSection";
import { gvsContent } from "@/data/gvsContent";

describe("EngagementSection & EngagementDrawer", () => {
  it("opens focus area drawer, cycles through Hotel/Transport/Software/Growth, and closes on Escape", async () => {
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

    const inspectButtons = screen.getAllByRole("button", {
      name: /Explore Scope/i,
    });
    expect(inspectButtons.length).toBe(4);
    await user.click(inspectButtons[0]!);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveTextContent("01 / 04");

    await user.click(screen.getByRole("button", { name: /Next Focus/i }));
    expect(screen.getByRole("dialog")).toHaveTextContent("02 / 04");

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog")).toHaveTextContent("01 / 04");

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog")).toHaveTextContent("04 / 04");

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog")).toHaveTextContent("01 / 04");

    await user.keyboard("{Escape}");
    await vi.waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
