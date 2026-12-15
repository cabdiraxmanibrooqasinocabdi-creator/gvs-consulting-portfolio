import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SystemsBlueprintPlate } from "@/components/SystemsBlueprintPlate";

describe("SystemsBlueprintPlate", () => {
  it("switches cleanly between Hotel PMS, Fleet Dispatch telemetry, and Web & Apps views", async () => {
    const user = userEvent.setup();

    render(<SystemsBlueprintPlate label="Software Development" />);

    const region = screen.getByRole("region", { name: "Software Development" });
    expect(region).toBeInTheDocument();

    const pmsTab = screen.getByRole("button", { name: /Hotel PMS/i });
    const dispatchTab = screen.getByRole("button", { name: /Fleet Dispatch/i });
    const appsTab = screen.getByRole("button", { name: /Web & Apps/i });

    expect(pmsTab).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/PMS CORE/i)).toBeInTheDocument();

    await user.click(dispatchTab);
    expect(dispatchTab).toHaveAttribute("aria-pressed", "true");
    expect(pmsTab).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/LIVE TELEMETRY/i)).toBeInTheDocument();

    await user.click(appsTab);
    expect(appsTab).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("DESKTOP WEB PORTAL")).toBeInTheDocument();
  });
});
