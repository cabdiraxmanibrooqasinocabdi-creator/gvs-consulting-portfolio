import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "@/components/CopyEmailButton";

describe("CopyEmailButton", () => {
  it("renders nothing when email is missing or unverified", () => {
    const { container: empty } = render(<CopyEmailButton />);
    expect(empty.firstChild).toBeNull();

    const { container: unverified } = render(
      <CopyEmailButton
        email={{
          address: "example@gvs.test",
          isVerifiedBusinessEmail: false,
          label: "Direct",
        }}
      />
    );
    expect(unverified.firstChild).toBeNull();
  });

  it("shows COPIED ✓ only after clipboard write resolves", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(
      <CopyEmailButton
        email={{
          address: "office@verified-gvs.example",
          isVerifiedBusinessEmail: true,
          label: "Direct Correspondence",
        }}
      />
    );

    const copyBtn = screen.getByRole("button", {
      name: /copy email address office@verified-gvs\.example/i,
    });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith("office@verified-gvs.example");
    expect(await screen.findByText("COPIED ✓")).toBeInTheDocument();
  });

  it("reports honest fallback error when clipboard write rejects", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(
      <CopyEmailButton
        email={{
          address: "office@verified-gvs.example",
          isVerifiedBusinessEmail: true,
          label: "Direct Correspondence",
        }}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /copy email address office@verified-gvs\.example/i,
      })
    );

    expect(await screen.findByText("CLIPBOARD UNAVAILABLE")).toBeInTheDocument();
    expect(
      screen.getByText(/Automatic clipboard access was blocked/i)
    ).toBeInTheDocument();
  });
});
