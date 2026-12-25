"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  CornerJoints,
  DiagonalCornerGuides,
} from "@/components/ArchitecturalFrame";
import { useLanguage } from "@/components/LanguageProvider";
import { TextRoll } from "@/components/TextRoll";
import type { BottleneckOption, ContactConfiguration } from "@/types/gvs";

interface InquiryFormProps {
  formConfig: ContactConfiguration["form"];
  sensitiveDataNotice: string;
  isDeliveryConfigured: boolean;
  directEmail?: string;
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

/**
 * Unboxed architectural correspondence sheet with crisp bottom-ruled inputs
 * matching print-style agency inquiry forms.
 */
export function InquiryForm({
  formConfig,
  sensitiveDataNotice,
  isDeliveryConfigured,
  directEmail,
}: InquiryFormProps) {
  const formId = useId();
  const { ui, getBottleneckLabel } = useLanguage();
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
      errors.fullName = ui.formFeedback.nameError;
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = ui.formFeedback.emailError;
    }
    if (data.organization.trim().length < 2) {
      errors.organization = ui.formFeedback.orgError;
    }
    if (!data.bottleneck) {
      errors.bottleneck = ui.formFeedback.bottleneckError;
    }
    if (data.message.trim().length < 20) {
      errors.message = ui.formFeedback.messageError;
    }
    if (!data.privacyAccepted) {
      errors.privacyAccepted = ui.formFeedback.privacyError;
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
        const next = { ...prev };
        delete next[field];
        return next;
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
        message: ui.formFeedback.requiredError,
      });
      return;
    }

    setSubmission({ kind: "submitting" });

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          organization: values.organization.trim(),
          bottleneck: values.bottleneck,
          message: values.message.trim(),
          privacyAccepted: values.privacyAccepted,
          website: values.website,
          formStartedAt: formStartedAtRef.current || undefined,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        inquiryId?: string;
        fieldErrors?: Record<string, string[]>;
      } | null;

      if (response.ok && payload?.ok) {
        setSubmission({
          kind: "success",
          message: payload.message || ui.formFeedback.successBody,
          inquiryId: payload.inquiryId,
        });
        setValues(INITIAL_VALUES);
        setFieldErrors({});
        return;
      }

      if (payload?.fieldErrors) {
        const nextFieldErrors: FieldErrors = {};
        for (const [key, messages] of Object.entries(payload.fieldErrors)) {
          if (messages && messages.length > 0) {
            nextFieldErrors[key as keyof FormValues] = messages[0];
          }
        }
        setFieldErrors(nextFieldErrors);
      }

      setSubmission({
        kind: "error",
        message: payload?.message || ui.formFeedback.errorFallback,
      });
    } catch {
      setSubmission({
        kind: "error",
        message: ui.formFeedback.errorFallback,
      });
    }
  };

  if (submission.kind === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-forest/25 bg-pure p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-6 w-6 shrink-0 text-forest"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              {ui.formFeedback.successTitle}
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl text-ink">
              {ui.formFeedback.successTitle}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-sage">
              {submission.message}
            </p>
            {submission.inquiryId && (
              <p className="mt-3 font-mono text-xs text-forest">
                Ref: {submission.inquiryId}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmission({ kind: "idle" });
                formStartedAtRef.current = Date.now();
              }}
              className="mt-6 inline-flex min-h-[44px] items-center border border-hairline bg-mist px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-canvas"
            >
              {ui.formFeedback.sendAnother}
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
      className="gvs-shadow-md relative border border-hairline bg-pure p-6 sm:p-8 lg:p-10"
    >
      <CornerJoints />
      <DiagonalCornerGuides className="opacity-[0.12]" />
      {!isDeliveryConfigured && (
        <div
          role="note"
          className="mb-7 border-s-2 border-forest bg-mist/70 px-4 py-3 text-xs leading-relaxed text-slate-sage"
        >
          <span className="font-semibold text-forest">
            {ui.formFeedback.notConfiguredTitle}:{" "}
          </span>
          {ui.formFeedback.notConfiguredBody}
          {directEmail && (
            <a
              href={`mailto:${directEmail}?subject=${encodeURIComponent(
                values.bottleneck
                  ? `[GVS Consulting] ${values.bottleneck}`
                  : "GVS Consulting — Private Inquiry"
              )}&body=${encodeURIComponent(
                [
                  values.fullName && `Name: ${values.fullName}`,
                  values.organization && `Organization: ${values.organization}`,
                  values.message && `\n${values.message}`,
                ]
                  .filter(Boolean)
                  .join("\n")
              )}`}
              dir="ltr"
              className="mt-2 inline-block font-mono text-[11px] font-semibold text-forest underline underline-offset-4 hover:text-emerald"
            >
              {directEmail} →
            </a>
          )}
        </div>
      )}

      {submission.kind === "error" && submission.message && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-7 flex items-start gap-3 border-s-2 border-red-700 bg-red-50/70 px-4 py-3.5 text-sm text-red-900"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
            aria-hidden="true"
          />
          <span>{submission.message}</span>
        </div>
      )}

      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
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

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-fullName`}
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
          >
            {formConfig.fullNameLabel}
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
            className="min-h-[46px] w-full rounded-none border-0 border-b border-forest/25 bg-transparent px-0 text-sm text-ink placeholder:text-slate-sage/55 transition-colors focus:border-forest focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p
              id={`${formId}-fullName-error`}
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
          >
            {formConfig.emailLabel}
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
            className="min-h-[46px] w-full rounded-none border-0 border-b border-forest/25 bg-transparent px-0 text-sm text-ink placeholder:text-slate-sage/55 transition-colors focus:border-forest focus:outline-none"
          />
          {fieldErrors.email && (
            <p
              id={`${formId}-email-error`}
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 grid gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-organization`}
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
          >
            {formConfig.organizationLabel}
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
            className="min-h-[46px] w-full rounded-none border-0 border-b border-forest/25 bg-transparent px-0 text-sm text-ink placeholder:text-slate-sage/55 transition-colors focus:border-forest focus:outline-none"
          />
          {fieldErrors.organization && (
            <p
              id={`${formId}-organization-error`}
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.organization}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-bottleneck`}
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
          >
            {formConfig.bottleneckLabel}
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
            className="min-h-[46px] w-full rounded-none border-0 border-b border-forest/25 bg-transparent px-0 text-sm text-ink transition-colors focus:border-forest focus:outline-none"
          >
            <option value="">{formConfig.bottleneckPlaceholder}</option>
            {formConfig.bottleneckOptions.map((option) => (
              <option key={option} value={option}>
                {getBottleneckLabel(option)}
              </option>
            ))}
          </select>
          {fieldErrors.bottleneck && (
            <p
              id={`${formId}-bottleneck-error`}
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.bottleneck}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7">
        <label
          htmlFor={`${formId}-message`}
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
        >
          {formConfig.messageLabel}
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          required
          placeholder={formConfig.messagePlaceholder}
          value={values.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? `${formId}-message-error` : undefined
          }
          className="w-full rounded-none border-0 border-b border-forest/25 bg-transparent px-0 py-3 text-sm text-ink placeholder:text-slate-sage/55 transition-colors focus:border-forest focus:outline-none"
        />
        {fieldErrors.message && (
          <p
            id={`${formId}-message-error`}
            className="mt-1.5 text-xs text-red-700"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-slate-sage">
        {sensitiveDataNotice}
      </p>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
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
            className="mt-1 h-4 w-4 rounded-none border-forest/35 text-forest accent-forest"
          />
          <span className="text-xs sm:text-sm leading-relaxed text-slate-sage">
            {formConfig.privacyLabel}
          </span>
        </label>
        {fieldErrors.privacyAccepted && (
          <p
            id={`${formId}-privacy-error`}
            className="mt-1.5 text-xs text-red-700"
          >
            {fieldErrors.privacyAccepted}
          </p>
        )}
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={submission.kind === "submitting"}
          className="inline-flex min-h-[50px] items-center justify-center gap-3 bg-forest px-8 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors hover:bg-emerald disabled:cursor-not-allowed disabled:opacity-60"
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
      </div>
    </form>
  );
}
