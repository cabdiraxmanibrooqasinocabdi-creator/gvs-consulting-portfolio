import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { IntroCurtain } from "@/components/IntroCurtain";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import {
  INTRO_STORAGE_KEY,
  useIntroChoreography,
} from "@/hooks/useIntroChoreography";

function IntroHarness() {
  const intro = useIntroChoreography();
  return (
    <SmoothScrollProvider>
      <div data-testid="intro-phase">{intro.phase}</div>
      <IntroCurtain phase={intro.phase} onSkip={intro.skip} />
      <button type="button" onClick={intro.replay}>
        Replay Test
      </button>
    </SmoothScrollProvider>
  );
}

describe("IntroCurtain & Reduced Motion Choreography", () => {
  it("shows architectural curtain on first visit and dismisses cleanly on Escape while persisting seen flag", async () => {
    const user = userEvent.setup();
    render(<IntroHarness />);

    expect(
      screen.getByRole("dialog", { name: /GVS Consulting architectural entrance/i })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await vi.waitFor(() => {
      expect(screen.getByTestId("intro-phase")).toHaveTextContent("done");
    });
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
  });

  it("bypasses intro immediately when repeat-visit sessionStorage key is set", () => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    render(<IntroHarness />);

    expect(screen.getByTestId("intro-phase")).toHaveTextContent("done");
    expect(
      screen.queryByRole("dialog", { name: /GVS Consulting architectural entrance/i })
    ).not.toBeInTheDocument();
  });

  it("bypasses intro immediately when prefers-reduced-motion: reduce is active", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(<IntroHarness />);
    expect(screen.getByTestId("intro-phase")).toHaveTextContent("done");
    expect(
      screen.queryByRole("dialog", { name: /GVS Consulting architectural entrance/i })
    ).not.toBeInTheDocument();
  });
});
