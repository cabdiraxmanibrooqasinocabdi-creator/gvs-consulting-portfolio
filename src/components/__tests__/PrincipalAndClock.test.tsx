import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { gvsContent } from "@/data/gvsContent";
import { LeadershipSection } from "@/sections/LeadershipSection";

function LanguageHarness() {
  const { locale, setLocale, content } = useLanguage();
  return (
    <div>
      <button type="button" onClick={() => setLocale("sv")}>
        Switch SV
      </button>
      <button type="button" onClick={() => setLocale("nl")}>
        Switch NL
      </button>
      <button type="button" onClick={() => setLocale("ar")}>
        Switch AR
      </button>
      <div data-testid="active-locale">{locale}</div>
      <h1>{content.hero.headlinePrimary}</h1>
    </div>
  );
}

describe("LeadershipSection & Multilingual RTL Switching", () => {
  it("renders Zakaria Osman (Founder & CEO) and Ayub Mumin (Co-Founder & COO) with zero images", () => {
    const { container } = render(
      <LeadershipSection leadership={gvsContent.leadershipSection} />
    );

    expect(
      screen.getByRole("heading", { name: "Zakaria Osman" })
    ).toBeInTheDocument();
    expect(screen.getByText("Founder & CEO")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Ayub Mumin" })
    ).toBeInTheDocument();
    expect(screen.getByText("Co-Founder & COO")).toBeInTheDocument();
    expect(container.querySelectorAll("img").length).toBe(0);
  });

  it("switches smoothly across Swedish, Dutch, and Arabic with RTL document direction", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageHarness />
      </LanguageProvider>
    );

    await user.click(screen.getByRole("button", { name: "Switch SV" }));
    expect(document.documentElement.lang).toBe("sv");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Strategiskt tänkande\. Praktiska lösningar\./i
    );

    await user.click(screen.getByRole("button", { name: "Switch NL" }));
    expect(document.documentElement.lang).toBe("nl");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Strategisch denken\. Praktische oplossingen\./i
    );

    await user.click(screen.getByRole("button", { name: "Switch AR" }));
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });
});
