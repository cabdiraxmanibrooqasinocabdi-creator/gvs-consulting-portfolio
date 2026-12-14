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
    await user.type(
      screen.getByLabelText(/Full Name/i),
      "Morgan Sterling"
    );
    await user.type(
      screen.getByLabelText(/Email Address/i),
      "morgan@sterling.example"
    );
    await user.type(
      screen.getByLabelText(/Organization \/ Individual/i),
      "Sterling Group"
    );
    await user.selectOptions(
      screen.getByLabelText(/Primary Bottleneck/i),
      "Demand exceeds current capacity"
    );
    await user.type(
      screen.getByLabelText(/Brief Context/i),
      "Inbound demand exceeds senior fulfillment capacity and we need offer structuring."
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

    await user.click(
      screen.getByRole("button", { name: /Submit Private Inquiry/i })
    );

    expect(
      await screen.findByText(/Please complete all required fields/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter your full name/i)
    ).toBeInTheDocument();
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
      /awaiting owner mail server credentials/i
    );

    await fillValidForm(user);
    await user.click(
      screen.getByRole("button", { name: /Submit Private Inquiry/i })
    );

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/not yet configured/i);
    expect(screen.queryByText(/INQUIRY DELIVERED/i)).not.toBeInTheDocument();
  });

  it("shows confirmed delivery state with reference ID only when API returns 200 ok:true", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          inquiryId: "GVS-1234ABCD",
          message: "Your inquiry has been delivered to GVS Consulting.",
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
    await user.click(
      screen.getByRole("button", { name: /Submit Private Inquiry/i })
    );

    await waitFor(() => {
      expect(screen.getByText(/INQUIRY DELIVERED/i)).toBeInTheDocument();
    });
    expect(screen.getByText("GVS-1234ABCD")).toBeInTheDocument();
  });
});
