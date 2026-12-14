import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { StockholmClock, formatStockholmClock } from "@/components/StockholmClock";
import { gvsContent } from "@/data/gvsContent";

describe("ResumeTimeline & StockholmClock", () => {
  it("renders Zakaria's 4 experience/academic entries cleanly without trailing dashes", () => {
    render(
      <ResumeTimeline
        entries={gvsContent.principal.resumeEntries}
        unavailableNotice={gvsContent.principal.resumeUnavailableNotice}
      />
    );

    expect(screen.getByText("Present")).toBeInTheDocument();
    expect(screen.getByText("Prior")).toBeInTheDocument();
    expect(screen.getByText("Degree")).toBeInTheDocument();
    expect(screen.getByText("Diploma")).toBeInTheDocument();
    expect(screen.queryByText("Present —")).not.toBeInTheDocument();
    expect(screen.getByText("Founder & Principal Advisor")).toBeInTheDocument();
  });

  it("formats Europe/Stockholm time as STO HH:MM CET/CEST", () => {
    const formatted = formatStockholmClock(new Date("2026-12-13T20:30:00Z"));
    expect(formatted).toMatch(/^STO \d{2}:\d{2} (CET|CEST)$/);

    render(<StockholmClock />);
    expect(screen.getByText(/^STO \d{2}:\d{2} (CET|CEST)$/)).toBeInTheDocument();
  });
});
