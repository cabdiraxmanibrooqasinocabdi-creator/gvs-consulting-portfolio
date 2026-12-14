"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { TextRoll } from "@/components/TextRoll";
import type { BottleneckOption, ContactConfiguration } from "@/types/gvs";

interface InquiryFormProps {
  formConfig: ContactConfiguration["form"];
  sensitiveDataNotice: string;
  isDeliveryConfigured: boolean;
}

interface FormValues {
  fullName: string;
  email: string;
  organization: string;
  bottleneck: BottleneckOption | "";
  message: string;
  privacyAccepted: boolean;
  website: string; // Honeypot
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

interface SubmissionState {
  kind: "idle" | "submitting" | "success" | "error";
  message?: string;
  inquiryId?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  organization: "",
  bottleneck: "",
  message: "",
  privacyAccepted: false,
  website: "",
};

export function InquiryForm({
  formConfig,
  sensitiveDataNotice,
  isDeliveryConfigured,
}: InquiryFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    kind: "idle",
  });
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const validateClient = (data: FormValues): FieldErrors => {
    const errors: FieldErrors = {};

    if (data.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (data.organization.trim().length < 2) {
      errors.organization =
        "Please enter your organization name or 'Private Individual'.";
    }
    if (!data.bottleneck) {
      errors.bottleneck = "Please select your primary bottleneck.";
    }
    if (data.message.trim().length < 20) {
      errors.message =
        "Please share at least 20 characters of context so we can review your inquiry.";
    }
    if (!data.privacyAccepted) {
      errors.privacyAccepted =
        "Please acknowledge the Privacy Policy notice before submitting.";
    }

    return errors;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    nextValue: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submission.kind === "error") {
      setSubmission({ kind: "idle" });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submission.kind === "submitting") return;

    const errors = validateClient(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmission({
        kind: "error",
        message: "Please complete all required fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setSubmission({ kind: "submitting" });

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-GVS-Inquiry-Request": "1",
        },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          organization: values.organization,
          bottleneck: values.bottleneck,
          message: values.message,
          privacyAccepted: values.privacyAccepted,
          website: values.website,
          formStartedAt: formStartedAtRef.current || Date.now(),
        }),
      });

      let payload: {
        ok?: boolean;
        inquiryId?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      } = {};

      try {
        payload = (await response.json()) as typeof payload;
      } catch {
        payload = {};
      }

      if (!response.ok || payload.ok !== true) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors as FieldErrors);
        }
        setSubmission({
          kind: "error",
          message:
            payload.message ||
            "Your inquiry could not be delivered at this time. Please verify your details and try again.",
        });
        return;
      }

      setSubmission({
        kind: "success",
        inquiryId: payload.inquiryId,
        message:
          payload.message ||
          "Your private inquiry has been delivered to GVS Consulting.",
      });
      setValues(INITIAL_VALUES);
      formStartedAtRef.current = Date.now();
    } catch {
      setSubmission({
        kind: "error",
        message:
          "A network error interrupted your submission. Please check your connection and try again.",
      });
    }
  };

  if (submission.kind === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-gold/50 bg-elevated p-7 sm:p-9"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-6 w-6 shrink-0 text-gold"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              INQUIRY DELIVERED
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ivory sm:text-3xl">
              Thank you for reaching out.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
              {submission.message}
            </p>
            {submission.inquiryId && (
              <p className="mt-4 font-mono text-xs tracking-[0.18em] text-ivory/90">
                REFERENCE ID:{" "}
                <span className="text-gold">{submission.inquiryId}</span>
              </p>
            )}
            <button
              type="button"
              onClick={() => setSubmission({ kind: "idle" })}
              className="mt-6 inline-flex min-h-[44px] items-center border border-hairline px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Private consulting inquiry form"
      className="border border-hairline bg-elevated p-6 sm:p-9"
    >
      {!isDeliveryConfigured && (
        <div
          role="note"
          className="mb-6 border border-gold/30 bg-obsidian px-4 py-3 text-xs leading-relaxed text-stone"
        >
          <span className="font-mono uppercase tracking-[0.16em] text-gold">
            Configuration Notice ·{" "}
          </span>
          Automated mail delivery is awaiting owner mail server credentials in
          this environment. Submissions are validated server-side and will not
          falsely report delivery until configured.
        </div>
      )}

      {/* Anti-spam honeypot hidden from visual and screen-reader users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field blank</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleFieldChange("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor={`${formId}-fullName`}
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
          >
            {formConfig.fullNameLabel} <span className="text-gold">*</span>
          </label>
          <input
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder={formConfig.fullNamePlaceholder}
            value={values.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? `${formId}-fullName-error` : undefined
            }
            className="min-h-[46px] w-full border border-hairline bg-obsidian px-4 py-2.5 text-sm text-ivory placeholder:text-stone/60 transition-colors focus:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian"
          />
          {fieldErrors.fullName && (
            <p
              id={`${formId}-fullName-error`}
              className="mt-1.5 text-xs text-amber-300"
            >
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor={`${formId}-email`}
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
          >
            {formConfig.emailLabel} <span className="text-gold">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={formConfig.emailPlaceholder}
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? `${formId}-email-error` : undefined
            }
            className="min-h-[46px] w-full border border-hairline bg-obsidian px-4 py-2.5 text-sm text-ivory placeholder:text-stone/60 transition-colors focus:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian"
          />
          {fieldErrors.email && (
            <p
              id={`${formId}-email-error`}
              className="mt-1.5 text-xs text-amber-300"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Organization */}
        <div>
          <label
            htmlFor={`${formId}-organization`}
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
          >
            {formConfig.organizationLabel} <span className="text-gold">*</span>
          </label>
          <input
            id={`${formId}-organization`}
            name="organization"
            type="text"
            required
            autoComplete="organization"
            placeholder={formConfig.organizationPlaceholder}
            value={values.organization}
            onChange={(e) => handleFieldChange("organization", e.target.value)}
            aria-invalid={Boolean(fieldErrors.organization)}
            aria-describedby={
              fieldErrors.organization
                ? `${formId}-organization-error`
                : undefined
            }
            className="min-h-[46px] w-full border border-hairline bg-obsidian px-4 py-2.5 text-sm text-ivory placeholder:text-stone/60 transition-colors focus:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian"
          />
          {fieldErrors.organization && (
            <p
              id={`${formId}-organization-error`}
              className="mt-1.5 text-xs text-amber-300"
            >
              {fieldErrors.organization}
            </p>
          )}
        </div>

        {/* Primary Bottleneck */}
        <div>
          <label
            htmlFor={`${formId}-bottleneck`}
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
          >
            {formConfig.bottleneckLabel} <span className="text-gold">*</span>
          </label>
          <select
            id={`${formId}-bottleneck`}
            name="bottleneck"
            required
            value={values.bottleneck}
            onChange={(e) =>
              handleFieldChange(
                "bottleneck",
                e.target.value as BottleneckOption | ""
              )
            }
            aria-invalid={Boolean(fieldErrors.bottleneck)}
            aria-describedby={
              fieldErrors.bottleneck ? `${formId}-bottleneck-error` : undefined
            }
            className="min-h-[46px] w-full border border-hairline bg-obsidian px-4 py-2.5 text-sm text-ivory transition-colors focus:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian"
          >
            <option value="" disabled>
              {formConfig.bottleneckPlaceholder}
            </option>
            {formConfig.bottleneckOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.bottleneck && (
            <p
              id={`${formId}-bottleneck-error`}
              className="mt-1.5 text-xs text-amber-300"
            >
              {fieldErrors.bottleneck}
            </p>
          )}
        </div>
      </div>

      {/* Brief Context Message */}
      <div className="mt-6">
        <label
          htmlFor={`${formId}-message`}
          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
        >
          {formConfig.messageLabel} <span className="text-gold">*</span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          required
          placeholder={formConfig.messagePlaceholder}
          value={values.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? `${formId}-message-error` : undefined
          }
          className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm leading-relaxed text-ivory placeholder:text-stone/60 transition-colors focus:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian"
        />
        {fieldErrors.message && (
          <p
            id={`${formId}-message-error`}
            className="mt-1.5 text-xs text-amber-300"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-stone">
        {sensitiveDataNotice}
      </p>

      {/* Privacy Acknowledgement */}
      <div className="mt-5">
        <label
          htmlFor={`${formId}-privacy`}
          className="flex cursor-pointer items-start gap-3"
        >
          <input
            id={`${formId}-privacy`}
            name="privacyAccepted"
            type="checkbox"
            checked={values.privacyAccepted}
            onChange={(e) =>
              handleFieldChange("privacyAccepted", e.target.checked)
            }
            aria-invalid={Boolean(fieldErrors.privacyAccepted)}
            aria-describedby={
              fieldErrors.privacyAccepted
                ? `${formId}-privacy-error`
                : undefined
            }
            className="mt-1 h-4 w-4 shrink-0 accent-[#E5C878]"
          />
          <span className="text-xs leading-relaxed text-ivory/85">
            {formConfig.privacyLabel}
          </span>
        </label>
        {fieldErrors.privacyAccepted && (
          <p
            id={`${formId}-privacy-error`}
            className="mt-1.5 text-xs text-amber-300"
          >
            {fieldErrors.privacyAccepted}
          </p>
        )}
      </div>

      {/* Submission Error Banner */}
      {submission.kind === "error" && submission.message && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-amber-400/40 bg-obsidian p-4 text-sm text-amber-200"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
            aria-hidden="true"
          />
          <span>{submission.message}</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="mt-7">
        <MagneticButton className="w-full sm:w-auto">
          <button
            type="submit"
            data-reticle-box
            disabled={submission.kind === "submitting"}
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-gold bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-highlight disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {submission.kind === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{formConfig.submittingLabel}</span>
              </>
            ) : (
              <>
                <TextRoll text={formConfig.submitLabel} />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </MagneticButton>
      </div>
    </form>
  );
}
