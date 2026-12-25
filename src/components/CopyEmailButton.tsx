"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, Copy } from "lucide-react";
import type { ContactEmailConfig } from "@/types/gvs";

interface CopyEmailButtonProps {
  email?: ContactEmailConfig;
}

type CopyState = "idle" | "copied" | "failed";

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (!email || !email.isVerifiedBusinessEmail || !email.address) {
    return null;
  }

  const handleCopy = async () => {
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(email.address);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className="flex w-full max-w-full flex-col items-start gap-2">
      {email.label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-sage">
          {email.label}
        </span>
      )}
      <div className="flex max-w-full flex-wrap items-stretch gap-2">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy email address ${email.address}`}
          className="gvs-shadow-sm group inline-flex min-h-[44px] max-w-full items-center gap-3 border border-hairline bg-pure px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest sm:px-5 sm:text-sm"
        >
          <span dir="ltr" className="break-all text-start">
            {email.address}
          </span>
          {state === "copied" ? (
            <span className="inline-flex shrink-0 items-center gap-1 bg-mint px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest">
              <Check className="h-3 w-3" aria-hidden="true" />
              COPIED ✓
            </span>
          ) : state === "failed" ? (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase text-red-700">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              CLIPBOARD UNAVAILABLE
            </span>
          ) : (
            <Copy
              className="h-4 w-4 shrink-0 text-slate-sage transition-colors group-hover:text-forest"
              aria-hidden="true"
            />
          )}
        </button>

        <a
          href={`mailto:${email.address}`}
          aria-label={`Email ${email.address}`}
          className="gvs-shadow-sm inline-flex min-h-[44px] items-center gap-1.5 border border-hairline bg-pure px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-canvas"
        >
          <span>Open Mail</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <span className="sr-only" aria-live="polite">
        {state === "copied"
          ? `Copied ${email.address} to clipboard`
          : state === "failed"
            ? "Automatic clipboard access was blocked — please copy manually."
            : ""}
      </span>
    </div>
  );
}
