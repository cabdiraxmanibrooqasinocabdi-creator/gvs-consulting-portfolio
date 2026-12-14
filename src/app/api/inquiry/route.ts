import { NextResponse, type NextRequest } from "next/server";
import {
  deliverInquiry,
  DeliveryNotConfiguredError,
  DeliveryTransportError,
  isInquiryDeliveryConfigured,
} from "@/lib/inquiry/delivery";
import {
  inquiryPayloadSchema,
  validateAntiSpamSignals,
} from "@/lib/inquiry/schema";
import {
  checkRateLimit,
  computeSubmissionFingerprint,
  extractClientIp,
  isDuplicateSubmission,
  recordAcceptedSubmission,
  verifyRequestOrigin,
} from "@/lib/inquiry/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 16_384;

function jsonNoStore(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function GET() {
  return jsonNoStore({ configured: isInquiryDeliveryConfigured() }, 200);
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonNoStore(
      {
        ok: false,
        code: "UNSUPPORTED_MEDIA_TYPE",
        message: "Content-Type must be application/json.",
      },
      415
    );
  }

  const originCheck = verifyRequestOrigin(request);
  if (!originCheck.ok) {
    return jsonNoStore(
      {
        ok: false,
        code: "FORBIDDEN_ORIGIN",
        message: "Request verification failed.",
      },
      403
    );
  }

  const clientIp = extractClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return jsonNoStore(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many inquiry attempts from this address. Please wait before trying again.",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BYTES) {
      return jsonNoStore(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Request body exceeds maximum allowed size.",
        },
        413
      );
    }
  }

  let rawBody: unknown;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_REQUEST_BYTES) {
      return jsonNoStore(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Request body exceeds maximum allowed size.",
        },
        413
      );
    }
    rawBody = JSON.parse(rawText);
  } catch {
    return jsonNoStore(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
      400
    );
  }

  const parsed = inquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return jsonNoStore(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      400
    );
  }

  const antiSpam = validateAntiSpamSignals(parsed.data);
  if (!antiSpam.ok) {
    return jsonNoStore(
      {
        ok: false,
        code: "SPAM_CHECK_FAILED",
        message: antiSpam.reason,
      },
      400
    );
  }

  const fingerprint = computeSubmissionFingerprint(parsed.data);
  if (isDuplicateSubmission(fingerprint)) {
    return jsonNoStore(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        message:
          "An identical inquiry was recently submitted. Please wait before resending.",
      },
      409
    );
  }

  try {
    const result = await deliverInquiry(parsed.data);
    recordAcceptedSubmission(fingerprint);

    return jsonNoStore(
      {
        ok: true,
        inquiryId: result.inquiryId,
        message:
          "Your inquiry has been delivered to GVS Consulting. Thank you for reaching out.",
      },
      200
    );
  } catch (error) {
    if (error instanceof DeliveryNotConfiguredError) {
      return jsonNoStore(
        {
          ok: false,
          code: "DELIVERY_NOT_CONFIGURED",
          message:
            "Automated inquiry delivery is not yet configured for this environment. Please contact the practice owner directly once verified correspondence channels are published.",
        },
        503
      );
    }

    if (error instanceof DeliveryTransportError) {
      return jsonNoStore(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We were unable to deliver your inquiry at this moment due to a mail transport issue. Please try again shortly.",
        },
        502
      );
    }

    return jsonNoStore(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred while processing your inquiry.",
      },
      500
    );
  }
}
