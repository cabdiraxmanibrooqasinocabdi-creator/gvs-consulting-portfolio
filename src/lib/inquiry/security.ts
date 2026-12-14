import { createHash } from "node:crypto";
import { isIP } from "node:net";
import type { NextRequest } from "next/server";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_STORE_ENTRIES = 2000;

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const duplicateStore = new Map<string, number>();

export function __resetInquirySecurityStores(): void {
  rateLimitStore.clear();
  duplicateStore.clear();
}

function normalizeValidIp(candidate: string | undefined | null): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  if (!trimmed) return null;
  return isIP(trimmed) !== 0 ? trimmed : null;
}

export function extractClientIp(request: NextRequest | Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = normalizeValidIp(forwardedFor.split(",")[0]);
    if (first) return first;
  }

  const realIp = normalizeValidIp(request.headers.get("x-real-ip"));
  if (realIp) return realIp;

  return "127.0.0.1";
}

function pruneOldRateEntries(nowMs: number): void {
  if (rateLimitStore.size < MAX_STORE_ENTRIES) return;
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  for (const [key, entry] of rateLimitStore.entries()) {
    const active = entry.timestamps.filter((t) => t > cutoff);
    if (active.length === 0) {
      rateLimitStore.delete(key);
    } else {
      entry.timestamps = active;
    }
  }

  // Bounded FIFO eviction if map still exceeds capacity under burst traffic
  while (rateLimitStore.size >= MAX_STORE_ENTRIES) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey === undefined) break;
    rateLimitStore.delete(oldestKey);
  }
}

export function checkRateLimit(
  clientKey: string,
  nowMs: number = Date.now()
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  pruneOldRateEntries(nowMs);

  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  const existing = rateLimitStore.get(clientKey);
  const recent = existing
    ? existing.timestamps.filter((t) => t > cutoff)
    : [];

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? nowMs;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    rateLimitStore.set(clientKey, { timestamps: recent });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(nowMs);
  rateLimitStore.set(clientKey, { timestamps: recent });
  return { allowed: true };
}

export function computeSubmissionFingerprint(input: {
  email: string;
  bottleneck: string;
  message: string;
}): string {
  const normalized = `${input.email.toLowerCase().trim()}|${input.bottleneck.trim()}|${input.message
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()}`;
  return createHash("sha256").update(normalized).digest("hex");
}

function pruneOldDuplicates(nowMs: number): void {
  if (duplicateStore.size < MAX_STORE_ENTRIES) return;
  const cutoff = nowMs - DUPLICATE_WINDOW_MS;
  for (const [hash, timestamp] of duplicateStore.entries()) {
    if (timestamp <= cutoff) {
      duplicateStore.delete(hash);
    }
  }

  while (duplicateStore.size >= MAX_STORE_ENTRIES) {
    const oldestKey = duplicateStore.keys().next().value;
    if (oldestKey === undefined) break;
    duplicateStore.delete(oldestKey);
  }
}

export function isDuplicateSubmission(
  fingerprint: string,
  nowMs: number = Date.now()
): boolean {
  pruneOldDuplicates(nowMs);
  const previous = duplicateStore.get(fingerprint);
  if (previous !== undefined && nowMs - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  return false;
}

export function recordAcceptedSubmission(
  fingerprint: string,
  nowMs: number = Date.now()
): void {
  pruneOldDuplicates(nowMs);
  duplicateStore.set(fingerprint, nowMs);
}

/**
 * Verifies same-origin CSRF protection:
 * 1. Requires explicit custom header `X-GVS-Inquiry-Request: 1` (cannot be sent by simple HTML form POST).
 * 2. When Origin or Referer is present, validates it matches the current request host or configured NEXT_PUBLIC_SITE_URL.
 */
export function verifyRequestOrigin(request: NextRequest | Request): {
  ok: boolean;
  reason?: string;
} {
  const customHeader = request.headers.get("x-gvs-inquiry-request");
  if (customHeader !== "1") {
    return {
      ok: false,
      reason: "Missing required request verification header.",
    };
  }

  const allowedOrigins = new Set<string>();
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "http";

  if (host) {
    allowedOrigins.add(`${proto}://${host}`.toLowerCase());
    allowedOrigins.add(`https://${host}`.toLowerCase());
    allowedOrigins.add(`http://${host}`.toLowerCase());
  }

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredSiteUrl) {
    try {
      allowedOrigins.add(new URL(configuredSiteUrl).origin.toLowerCase());
    } catch {
      // Ignore malformed env URL
    }
  }

  const originHeader = request.headers.get("origin");
  if (originHeader) {
    const normalizedOrigin = originHeader.toLowerCase();
    if (allowedOrigins.size > 0 && !allowedOrigins.has(normalizedOrigin)) {
      return { ok: false, reason: "Origin mismatch." };
    }
    return { ok: true };
  }

  const refererHeader = request.headers.get("referer");
  if (refererHeader) {
    try {
      const refererOrigin = new URL(refererHeader).origin.toLowerCase();
      if (allowedOrigins.size > 0 && !allowedOrigins.has(refererOrigin)) {
        return { ok: false, reason: "Referer origin mismatch." };
      }
    } catch {
      return { ok: false, reason: "Invalid referer header." };
    }
  }

  return { ok: true };
}
