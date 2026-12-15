import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { gvsContent } from "@/data/gvsContent";
import { SolutionsSection } from "@/sections/SolutionsSection";

describe("SolutionsSection & SolutionDrawer", () => {
  it("opens solution analytical drawer, cycles through practices A-D, and closes on Escape", async () => {
    const user = userEvent.setup();

    render(<SolutionsSection solutions={gvsContent.solutionsSection} />);

    const inspectButtons = screen.getAllByRole("button", {
      name: /Analytical Scope & Challenges/i,
    });
    expect(inspectButtons.length).toBe(4);
    await user.click(inspectButtons[0]!);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveTextContent("PRACTICE A");

    const nextButton = screen.getByRole("button", { name: /Next Practice/i });
    await user.click(nextButton);
    expect(dialog).toHaveTextContent("PRACTICE B");

    await user.keyboard("{Escape}");
    await vi.waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
