import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { gvsContent } from "@/data/gvsContent";
import { PrincipalSection } from "@/sections/PrincipalSection";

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

describe("PrincipalSection & Multilingual RTL Switching", () => {
  it("renders Zakaria Osman as Partner & Lead Consultant with Hotel, Transport & Software practice entries and zero images", () => {
    const { container } = render(
      <PrincipalSection principal={gvsContent.principal} />
    );

    expect(
      screen.getByRole("heading", { name: "Zakaria Osman" })
    ).toBeInTheDocument();
    expect(screen.getAllByText("Partner & Lead Consultant").length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", { name: "Hotel & Hospitality Advisory" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Transport & Logistics Business" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Software Development — Systems, Websites & Apps",
      })
    ).toBeInTheDocument();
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
      /Drift organiserad med omsorg/i
    );

    await user.click(screen.getByRole("button", { name: "Switch NL" }));
    expect(document.documentElement.lang).toBe("nl");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Operaties met zorg ingericht/i
    );

    await user.click(screen.getByRole("button", { name: "Switch AR" }));
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });
});
