import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { InquiryForm } from "@/components/InquiryForm";
import { gvsContent } from "@/data/gvsContent";

describe("InquiryForm", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
    await user.type(screen.getByLabelText(/Full Name/i), "Alex Andersson");
    await user.type(
      screen.getByLabelText(/Email Address/i),
      "alex@enterprise.example"
    );
    await user.type(
      screen.getByLabelText(/Organization/i),
      "Nordic Holdings AB"
    );
    await user.selectOptions(
      screen.getByLabelText(/Primary Inquiry Area/i),
      "Business & expansion strategy"
    );
    await user.type(
      screen.getByLabelText(/Brief Context/i),
      "We are evaluating market expansion options and seeking operational structure before scaling."
    );
    await user.click(screen.getByRole("checkbox"));
  }

  it("shows client-side validation errors on empty submission", async () => {
    const user = userEvent.setup();
    render(
      <InquiryForm
        formConfig={gvsContent.contact.form}
        sensitiveDataNotice={gvsContent.contact.sensitiveDataNotice}
        isDeliveryConfigured={true}
      />
    );

    await user.click(screen.getByRole("button", { name: /Submit Inquiry/i }));

    expect(
      await screen.findByText(/Please complete all required fields/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter a valid email address/i)
    ).toBeInTheDocument();
  });

  it("never fakes success when server returns 503 DELIVERY_NOT_CONFIGURED", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: false,
          code: "DELIVERY_NOT_CONFIGURED",
          message: "Automated inquiry delivery is not yet configured.",
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      )
    );

    render(
      <InquiryForm
        formConfig={gvsContent.contact.form}
        sensitiveDataNotice={gvsContent.contact.sensitiveDataNotice}
        isDeliveryConfigured={false}
      />
    );

    expect(screen.getByRole("note")).toHaveTextContent(
      /SMTP configuration/i
    );

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Submit Inquiry/i }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/not yet configured/i);
    expect(screen.queryByText(/Inquiry Received/i)).not.toBeInTheDocument();
  });

  it("displays real confirmation when API succeeds", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          inquiryId: "GVS-2026-8810",
          message: "Your inquiry has been delivered successfully.",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    render(
      <InquiryForm
        formConfig={gvsContent.contact.form}
        sensitiveDataNotice={gvsContent.contact.sensitiveDataNotice}
        isDeliveryConfigured={true}
      />
    );

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Submit Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        /GVS-2026-8810/i
      );
    });
  });
});
