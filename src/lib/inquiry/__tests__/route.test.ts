// @vitest-environment node
import { createHmac } from "node:crypto";
import http from "node:http";
import net from "node:net";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/inquiry/route";
import { __resetInquirySecurityStores } from "@/lib/inquiry/security";

function buildValidBody(overrides: Record<string, unknown> = {}) {
  return {
    fullName: "Jordan Mercer",
    email: "jordan@mercer-ops.example",
    organization: "Mercer Advisory",
    bottleneck: "Demand exceeds current capacity",
    message:
      "Our boutique service firm has a multi-month waitlist and needs structured offer tiers and fulfillment design.",
    privacyAccepted: true,
    website: "",
    formStartedAt: Date.now() - 6000,
    ...overrides,
  };
}

function makePostRequest(
  body: unknown,
  options: {
    ip?: string;
    origin?: string;
    includeHeader?: boolean;
    contentType?: string;
  } = {}
): NextRequest {
  const headers = new Headers();
  headers.set("host", "localhost:3000");
  headers.set("content-type", options.contentType ?? "application/json");
  headers.set("x-forwarded-for", options.ip ?? "198.51.100.10");
  if (options.origin !== undefined) {
    if (options.origin) headers.set("origin", options.origin);
  } else {
    headers.set("origin", "http://localhost:3000");
  }
  if (options.includeHeader !== false) {
    headers.set("x-gvs-inquiry-request", "1");
  }

  return new NextRequest("http://localhost:3000/api/inquiry", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function startEphemeralSmtpServer(): Promise<{
  port: number;
  receivedData: () => string;
  close: () => Promise<void>;
}> {
  let captured = "";
  const server = net.createServer((socket) => {
    let readingData = false;
    socket.write("220 localhost ESMTP GVS-Test\r\n");

    socket.on("data", (chunk) => {
      const text = chunk.toString("utf8");
      if (readingData) {
        captured += text;
        if (captured.includes("\r\n.\r\n")) {
          readingData = false;
          socket.write("250 2.0.0 Ok: queued\r\n");
        }
        return;
      }

      const lines = text.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        const upper = line.toUpperCase();
        if (upper.startsWith("EHLO") || upper.startsWith("HELO")) {
          socket.write("250-localhost\r\n250 SIZE 35882577\r\n");
        } else if (upper.startsWith("MAIL FROM:") || upper.startsWith("RCPT TO:")) {
          socket.write("250 2.1.0 Ok\r\n");
        } else if (upper === "DATA") {
          readingData = true;
          socket.write("354 End data with <CR><LF>.<CR><LF>\r\n");
        } else if (upper === "QUIT") {
          socket.write("221 2.0.0 Bye\r\n");
          socket.end();
        } else {
          socket.write("250 Ok\r\n");
        }
      }
    });
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const address = server.address() as net.AddressInfo;

  return {
    port: address.port,
    receivedData: () => captured,
    close: () =>
      new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve()))
      ),
  };
}

async function startEphemeralWebhookServer(statusCode = 200): Promise<{
  url: string;
  lastRequest: () => { body: string; signature?: string } | null;
  close: () => Promise<void>;
}> {
  let latest: { body: string; signature?: string } | null = null;
  const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString("utf8");
    });
    req.on("end", () => {
      latest = {
        body,
        signature: req.headers["x-gvs-signature"] as string | undefined,
      };
      res.writeHead(statusCode, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ received: statusCode < 400 }));
    });
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const address = server.address() as net.AddressInfo;

  return {
    url: `http://127.0.0.1:${address.port}/hook`,
    lastRequest: () => latest,
    close: () =>
      new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve()))
      ),
  };
}

const ENV_KEYS = [
  "INQUIRY_DELIVERY_PROVIDER",
  "INQUIRY_TO_EMAIL",
  "INQUIRY_FROM_EMAIL",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_SECURE",
  "SMTP_USER",
  "SMTP_PASS",
  "RESEND_API_KEY",
  "INQUIRY_WEBHOOK_URL",
  "INQUIRY_WEBHOOK_SECRET",
] as const;

describe("/api/inquiry route integration tests", () => {
  const savedEnv: Partial<Record<(typeof ENV_KEYS)[number], string | undefined>> =
    {};

  beforeEach(() => {
    __resetInquirySecurityStores();
    for (const key of ENV_KEYS) {
      savedEnv[key] = process.env[key];
      delete process.env[key];
    }
  });

  afterEach(() => {
    for (const key of ENV_KEYS) {
      const val = savedEnv[key];
      if (val === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = val;
      }
    }
  });

  it("reports configured=false on GET and returns honest 503 on POST when unconfigured", async () => {
    const getRes = await GET();
    expect(getRes.status).toBe(200);
    expect(await getRes.json()).toEqual({ configured: false });

    const res = await POST(makePostRequest(buildValidBody()));
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.code).toBe("DELIVERY_NOT_CONFIGURED");
  });

  it("enforces CSRF/origin verification and rejects mismatched origins", async () => {
    const missingHeaderRes = await POST(
      makePostRequest(buildValidBody(), { includeHeader: false })
    );
    expect(missingHeaderRes.status).toBe(403);

    const badOriginRes = await POST(
      makePostRequest(buildValidBody(), { origin: "https://evil.example" })
    );
    expect(badOriginRes.status).toBe(403);
  });

  it("validates payload fields and anti-spam timing/honeypot", async () => {
    const invalidRes = await POST(
      makePostRequest(buildValidBody({ email: "bad", message: "short" }))
    );
    expect(invalidRes.status).toBe(400);
    const invalidJson = await invalidRes.json();
    expect(invalidJson.code).toBe("VALIDATION_ERROR");
    expect(invalidJson.fieldErrors.email).toBeDefined();
    expect(invalidJson.fieldErrors.message).toBeDefined();

    const honeypotRes = await POST(
      makePostRequest(buildValidBody({ website: "http://bot.example" }))
    );
    expect(honeypotRes.status).toBe(400);
    expect((await honeypotRes.json()).code).toBe("SPAM_CHECK_FAILED");
  });

  it("delivers real email through an ephemeral local SMTP server and prevents duplicate resubmission", async () => {
    const smtp = await startEphemeralSmtpServer();
    try {
      process.env.INQUIRY_DELIVERY_PROVIDER = "smtp";
      process.env.INQUIRY_TO_EMAIL = "owner@gvs.test";
      process.env.INQUIRY_FROM_EMAIL = "noreply@gvs.test";
      process.env.SMTP_HOST = "127.0.0.1";
      process.env.SMTP_PORT = String(smtp.port);
      process.env.SMTP_SECURE = "false";

      const getRes = await GET();
      expect(await getRes.json()).toEqual({ configured: true });

      const body = buildValidBody();
      const res = await POST(makePostRequest(body, { ip: "198.51.100.22" }));
      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.ok).toBe(true);
      expect(json.inquiryId).toMatch(/^GVS-[A-F0-9]{8}$/);

      const rawMail = smtp.receivedData();
      expect(rawMail).toContain("Jordan Mercer");
      expect(rawMail).toContain("Mercer Advisory");
      expect(rawMail).toContain("Demand exceeds current capacity");

      // Duplicate submission from another IP still blocked within window
      const dupRes = await POST(
        makePostRequest(body, { ip: "198.51.100.23" })
      );
      expect(dupRes.status).toBe(409);
      expect((await dupRes.json()).code).toBe("DUPLICATE_SUBMISSION");
    } finally {
      await smtp.close();
    }
  });

  it("delivers signed HMAC-SHA256 webhook payloads and propagates upstream failures as 502", async () => {
    const okHook = await startEphemeralWebhookServer(200);
    try {
      process.env.INQUIRY_DELIVERY_PROVIDER = "webhook";
      process.env.INQUIRY_WEBHOOK_URL = okHook.url;
      process.env.INQUIRY_WEBHOOK_SECRET = "test-webhook-secret";

      const res = await POST(makePostRequest(buildValidBody(), { ip: "198.51.100.30" }));
      expect(res.status).toBe(200);
      const captured = okHook.lastRequest();
      expect(captured).not.toBeNull();
      const expectedSig =
        "sha256=" +
        createHmac("sha256", "test-webhook-secret")
          .update(captured!.body)
          .digest("hex");
      expect(captured!.signature).toBe(expectedSig);
    } finally {
      await okHook.close();
    }

    const failingHook = await startEphemeralWebhookServer(500);
    try {
      process.env.INQUIRY_WEBHOOK_URL = failingHook.url;
      const failRes = await POST(
        makePostRequest(
          buildValidBody({ message: "Another unique inquiry message with plenty of detail." }),
          { ip: "198.51.100.31" }
        )
      );
      expect(failRes.status).toBe(502);
      expect((await failRes.json()).code).toBe("DELIVERY_FAILED");
    } finally {
      await failingHook.close();
    }
  });

  it("enforces IP rate limiting (429) with Retry-After header", async () => {
    for (let i = 0; i < 5; i++) {
      const res = await POST(
        makePostRequest(
          buildValidBody({
            message: `Inquiry attempt number ${i} with enough detail for validation.`,
          }),
          { ip: "203.0.113.9" }
        )
      );
      expect(res.status).toBe(503);
    }

    const blocked = await POST(
      makePostRequest(buildValidBody(), { ip: "203.0.113.9" })
    );
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
    expect(blocked.headers.get("Cache-Control")).toBe("no-store");
    expect((await blocked.json()).code).toBe("RATE_LIMITED");
  });

  it("rejects oversized request payloads with 413 and sets Cache-Control: no-store", async () => {
    const oversizedMessage = "x".repeat(20_000);
    const res = await POST(
      makePostRequest(
        buildValidBody({ message: oversizedMessage }),
        { ip: "203.0.113.42" }
      )
    );
    expect(res.status).toBe(413);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    expect((await res.json()).code).toBe("PAYLOAD_TOO_LARGE");
  });
});
