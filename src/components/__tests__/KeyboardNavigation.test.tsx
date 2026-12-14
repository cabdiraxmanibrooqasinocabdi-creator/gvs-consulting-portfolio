import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Navigation } from "@/components/Navigation";
import { AdvisorySection } from "@/sections/AdvisorySection";
import { gvsContent } from "@/data/gvsContent";

describe("Keyboard Navigation & Disclosure Accessibility", () => {
  it("opens mobile menu dialog and restores state cleanly on Escape", async () => {
    const user = userEvent.setup();
    render(
      <Navigation
        brandName={gvsContent.brand.fullName}
        chapters={gvsContent.chapters}
        activeChapterId="overview"
      />
    );

    const openBtn = screen.getByRole("button", { name: /Open navigation menu/i });
    expect(openBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(openBtn);
    const dialog = await screen.findByRole("dialog", { name: /Site navigation/i });
    expect(dialog).toBeInTheDocument();
    expect(openBtn).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    await vi.waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /Site navigation/i })
      ).not.toBeInTheDocument();
    });
  });

  it("toggles AdvisorySection service panels via keyboard activation and updates aria-expanded", async () => {
    const user = userEvent.setup();
    render(
      <AdvisorySection
        title={gvsContent.advisorySection.title}
        intro={gvsContent.advisorySection.intro}
        services={gvsContent.advisorySection.services}
        processHeading={gvsContent.advisorySection.processHeading}
        processIntro={gvsContent.advisorySection.processIntro}
        processSteps={gvsContent.advisorySection.processSteps}
      />
    );

    const secondService = gvsContent.advisorySection.services[1]!;
    const trigger = screen.getByRole("button", { name: secondService.title });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    trigger.focus();
    await user.keyboard("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(secondService.triggers)).toBeInTheDocument();

    await user.keyboard(" ");
    await vi.waitFor(() => {
      expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
  });
});
