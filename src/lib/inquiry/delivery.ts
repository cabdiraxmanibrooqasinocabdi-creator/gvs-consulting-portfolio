import { createHmac, randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { escapeHtml, type InquiryPayload } from "@/lib/inquiry/schema";

export type DeliveryProviderName = "smtp" | "resend" | "webhook";

export class DeliveryNotConfiguredError extends Error {
  constructor(message = "Inquiry delivery service is not configured.") {
    super(message);
    this.name = "DeliveryNotConfiguredError";
  }
}

export class DeliveryTransportError extends Error {
  constructor(message = "Failed to deliver inquiry through upstream transport.") {
    super(message);
    this.name = "DeliveryTransportError";
  }
}

export interface SmtpDeliveryConfig {
  provider: "smtp";
  toEmail: string;
  fromEmail: string;
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
}

export interface ResendDeliveryConfig {
  provider: "resend";
  toEmail: string;
  fromEmail: string;
  apiKey: string;
}

export interface WebhookDeliveryConfig {
  provider: "webhook";
  webhookUrl: string;
  webhookSecret?: string;
}

export type InquiryDeliveryConfig =
  | SmtpDeliveryConfig
  | ResendDeliveryConfig
  | WebhookDeliveryConfig;

export function getInquiryDeliveryConfig(): InquiryDeliveryConfig | null {
  const provider = process.env.INQUIRY_DELIVERY_PROVIDER?.trim().toLowerCase();

  if (provider === "smtp") {
    const toEmail =
      process.env.INQUIRY_TO_EMAIL?.trim() || "Grandvisionstrategy@gmail.com";
    const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();
    const host = process.env.SMTP_HOST?.trim();
    const portRaw = process.env.SMTP_PORT?.trim() || "587";
    const port = Number.parseInt(portRaw, 10);
    const secure = process.env.SMTP_SECURE?.trim().toLowerCase() === "true";
    const user = process.env.SMTP_USER?.trim() || undefined;
    const pass = process.env.SMTP_PASS?.trim() || undefined;

    if (
      !toEmail ||
      !fromEmail ||
      !host ||
      !Number.isFinite(port) ||
      port <= 0 ||
      port > 65535
    ) {
      return null;
    }

    return {
      provider: "smtp",
      toEmail,
      fromEmail,
      host,
      port,
      secure,
      user,
      pass,
    };
  }

  if (provider === "resend") {
    const toEmail =
      process.env.INQUIRY_TO_EMAIL?.trim() || "Grandvisionstrategy@gmail.com";
    const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();
    const apiKey = process.env.RESEND_API_KEY?.trim();

    if (!toEmail || !fromEmail || !apiKey) {
      return null;
    }

    return {
      provider: "resend",
      toEmail,
      fromEmail,
      apiKey,
    };
  }

  if (provider === "webhook") {
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
    const webhookSecret = process.env.INQUIRY_WEBHOOK_SECRET?.trim() || undefined;

    if (!webhookUrl) {
      return null;
    }

    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return null;
      }
    } catch {
      return null;
    }

    return {
      provider: "webhook",
      webhookUrl,
      webhookSecret,
    };
  }

  return null;
}

export function isInquiryDeliveryConfigured(): boolean {
  return getInquiryDeliveryConfig() !== null;
}

function buildInquiryEmailContent(
  inquiryId: string,
  payload: InquiryPayload,
  submittedAtIso: string
): { subject: string; text: string; html: string } {
  const safeSubjectSegment = `${payload.bottleneck} — ${payload.organization}`
    .replace(/[\r\n]+/g, " ")
    .trim();
  const subject = `[GVS Consulting Inquiry] ${safeSubjectSegment}`;

  const text = [
    `GVS CONSULTING — PRIVATE INQUIRY`,
    `Reference ID: ${inquiryId}`,
    `Submitted At: ${submittedAtIso}`,
    ``,
    `Full Name: ${payload.fullName}`,
    `Email Address: ${payload.email}`,
    `Organization / Individual: ${payload.organization}`,
    `Primary Bottleneck: ${payload.bottleneck}`,
    ``,
    `Brief Context:`,
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family: Georgia, serif; background:#F6F6F4; color:#0D0E10; padding:32px; border:1px solid #D8D9D5;">
      <p style="font-family: monospace; font-size:11px; letter-spacing:0.2em; color:#0D0E10; margin:0 0 16px;">
        GVS CONSULTING · CLIENT INQUIRY · ${escapeHtml(inquiryId)}
      </p>
      <h2 style="margin:0 0 24px; font-weight:500; color:#0D0E10;">
        ${escapeHtml(payload.bottleneck)}
      </h2>
      <table style="width:100%; border-collapse:collapse; font-family: sans-serif; font-size:14px;">
        <tr>
          <td style="padding:8px 0; color:#4E525A; width:190px;">Full Name</td>
          <td style="padding:8px 0; color:#0D0E10; font-weight:600;">${escapeHtml(payload.fullName)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0; color:#4E525A;">Email Address</td>
          <td style="padding:8px 0; color:#0D0E10;">${escapeHtml(payload.email)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0; color:#4E525A;">Organization / Project</td>
          <td style="padding:8px 0; color:#0D0E10;">${escapeHtml(payload.organization)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0; color:#4E525A;">Submitted At</td>
          <td style="padding:8px 0; color:#4E525A;">${escapeHtml(submittedAtIso)}</td>
        </tr>
      </table>
      <div style="margin-top:24px; padding-top:16px; border-top:1px solid #D8D9D5;">
        <p style="font-family: monospace; font-size:11px; letter-spacing:0.16em; color:#4E525A; margin:0 0 8px;">
          PROJECT OVERVIEW
        </p>
        <p style="font-family: sans-serif; font-size:14px; line-height:1.65; color:#0D0E10; white-space:pre-line; margin:0;">
          ${escapeHtml(payload.message)}
        </p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function sendViaSmtp(
  config: SmtpDeliveryConfig,
  inquiryId: string,
  payload: InquiryPayload,
  submittedAtIso: string
): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth:
      config.user && config.pass
        ? { user: config.user, pass: config.pass }
        : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const { subject, text, html } = buildInquiryEmailContent(
    inquiryId,
    payload,
    submittedAtIso
  );

  try {
    const info = await transporter.sendMail({
      from: config.fromEmail,
      to: config.toEmail,
      replyTo: payload.email,
      subject,
      text,
      html,
    });

    if (!info.accepted || info.accepted.length === 0) {
      throw new DeliveryTransportError(
        "SMTP server did not accept the recipient."
      );
    }
  } finally {
    transporter.close();
  }
}

async function sendViaResend(
  config: ResendDeliveryConfig,
  inquiryId: string,
  payload: InquiryPayload,
  submittedAtIso: string
): Promise<void> {
  const { subject, text, html } = buildInquiryEmailContent(
    inquiryId,
    payload,
    submittedAtIso
  );

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [config.toEmail],
      reply_to: payload.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    throw new DeliveryTransportError(
      `Email delivery service returned status ${response.status}.`
    );
  }
}

async function sendViaWebhook(
  config: WebhookDeliveryConfig,
  inquiryId: string,
  payload: InquiryPayload,
  submittedAtIso: string
): Promise<void> {
  const bodyObject = {
    inquiryId,
    submittedAt: submittedAtIso,
    fullName: payload.fullName,
    email: payload.email,
    organization: payload.organization,
    bottleneck: payload.bottleneck,
    message: payload.message,
  };
  const bodyJson = JSON.stringify(bodyObject);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-GVS-Inquiry-Id": inquiryId,
  };

  if (config.webhookSecret) {
    const signature = createHmac("sha256", config.webhookSecret)
      .update(bodyJson)
      .digest("hex");
    headers["X-GVS-Signature"] = `sha256=${signature}`;
  }

  const response = await fetch(config.webhookUrl, {
    method: "POST",
    headers,
    body: bodyJson,
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    throw new DeliveryTransportError(
      `Webhook delivery target returned status ${response.status}.`
    );
  }
}

export async function deliverInquiry(
  payload: InquiryPayload
): Promise<{ inquiryId: string; provider: DeliveryProviderName }> {
  const config = getInquiryDeliveryConfig();
  if (!config) {
    throw new DeliveryNotConfiguredError(
      "Private inquiry delivery is awaiting owner email configuration."
    );
  }

  const inquiryId = `GVS-${randomUUID().slice(0, 8).toUpperCase()}`;
  const submittedAtIso = new Date().toISOString();

  try {
    if (config.provider === "smtp") {
      await sendViaSmtp(config, inquiryId, payload, submittedAtIso);
    } else if (config.provider === "resend") {
      await sendViaResend(config, inquiryId, payload, submittedAtIso);
    } else {
      await sendViaWebhook(config, inquiryId, payload, submittedAtIso);
    }

    return { inquiryId, provider: config.provider };
  } catch (error) {
    if (
      error instanceof DeliveryNotConfiguredError ||
      error instanceof DeliveryTransportError
    ) {
      throw error;
    }
    throw new DeliveryTransportError(
      error instanceof Error
        ? error.message
        : "Unexpected error during inquiry delivery."
    );
  }
}
