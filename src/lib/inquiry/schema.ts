import { z } from "zod";
import type { BottleneckOption } from "@/types/gvs";

export const BOTTLENECK_OPTIONS = [
  "Hotel & hospitality operations",
  "Transport & logistics workflows",
  "Software, systems, websites or apps",
  "Demand exceeds current capacity",
  "Products or services need restructuring",
  "Operational bottlenecks",
  "Marketing workflow improvements",
  "Strategic business direction",
  "Private individual advisory",
  "Other",
] as const satisfies readonly BottleneckOption[];

/**
 * Strips ASCII control characters (preserving standard newlines/tabs where appropriate)
 * and removes angle brackets to prevent raw HTML injection in downstream notifications.
 */
export function sanitizeTextInput(
  value: string,
  options: { allowNewlines?: boolean } = {}
): string {
  const withoutControls = options.allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F]/g, " ");

  const strippedAngles = withoutControls.replace(/[<>]/g, "");

  if (options.allowNewlines) {
    return strippedAngles
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  return strippedAngles.replace(/\s+/g, " ").trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const inquiryPayloadSchema = z.object({
  fullName: z
    .string()
    .transform((v) => sanitizeTextInput(v))
    .pipe(
      z
        .string()
        .min(2, "Please provide your full name (at least 2 characters).")
        .max(120, "Full name must not exceed 120 characters.")
    ),
  email: z
    .string()
    .transform((v) => sanitizeTextInput(v).toLowerCase())
    .pipe(
      z
        .string()
        .min(5, "Please provide a valid email address.")
        .max(254, "Email address must not exceed 254 characters.")
        .email("Please provide a valid email address.")
    ),
  organization: z
    .string()
    .transform((v) => sanitizeTextInput(v))
    .pipe(
      z
        .string()
        .min(2, "Please enter your organization or 'Private Client'.")
        .max(160, "Organization must not exceed 160 characters.")
    ),
  bottleneck: z.enum(BOTTLENECK_OPTIONS, {
    errorMap: () => ({
      message: "Please select the primary focus area.",
    }),
  }),
  message: z
    .string()
    .transform((v) => sanitizeTextInput(v, { allowNewlines: true }))
    .pipe(
      z
        .string()
        .min(
          20,
          "Please share a brief overview of at least 20 characters so we can review your inquiry."
        )
        .max(3000, "Message must not exceed 3,000 characters.")
    ),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge the Privacy Notice before submitting.",
    }),
  }),
  website: z.string().max(200).optional().default(""),
  formStartedAt: z.number().int().nonnegative().optional(),
});

export type InquiryPayload = z.infer<typeof inquiryPayloadSchema>;

export interface SanitizedInquirySubmission {
  fullName: string;
  email: string;
  organization: string;
  bottleneck: BottleneckOption;
  message: string;
  receivedAtIso: string;
}

export function validateAntiSpamSignals(
  payload: Pick<InquiryPayload, "website" | "formStartedAt">,
  nowMs: number = Date.now()
): { ok: true } | { ok: false; reason: string } {
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: false, reason: "Automated submission rejected." };
  }

  if (typeof payload.formStartedAt === "number") {
    const elapsedMs = nowMs - payload.formStartedAt;
    if (elapsedMs >= 0 && elapsedMs < 1500) {
      return {
        ok: false,
        reason: "Submission completed too quickly. Please review and try again.",
      };
    }
  }

  return { ok: true };
}
