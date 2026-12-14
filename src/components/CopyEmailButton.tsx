"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import type { ContactEmailConfig } from "@/types/gvs";

interface CopyEmailButtonProps {
  email?: ContactEmailConfig;
}

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!email || !email.isVerifiedBusinessEmail || !email.address.trim()) {
    return null;
  }

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== "function"
    ) {
      setStatus("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(email.address);
      setStatus("copied");
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
          {email.label}
        </span>
        <span
          aria-live="polite"
          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
            status === "copied"
              ? "text-gold"
              : status === "error"
                ? "text-amber-300"
                : "text-stone"
          }`}
        >
          {status === "copied"
            ? "COPIED ✓"
            : status === "error"
              ? "CLIPBOARD UNAVAILABLE"
              : "CLICK TO COPY"}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy email address ${email.address} to clipboard`}
          className="group inline-flex min-h-[44px] items-center gap-3 text-left font-serif text-2xl text-ivory transition-colors hover:text-gold sm:text-3xl"
        >
          <span className="break-all">{email.address}</span>
          {status === "copied" ? (
            <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          ) : (
            <Copy
              className="h-4 w-4 shrink-0 text-stone transition-colors group-hover:text-gold"
              aria-hidden="true"
            />
          )}
        </button>

        <a
          href={`mailto:${email.address}`}
          aria-label={`Compose email to ${email.address}`}
          className="inline-flex min-h-[40px] items-center gap-2 border border-hairline px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-stone transition-colors hover:border-gold hover:text-gold"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mailto</span>
        </a>
      </div>

      {status === "error" && (
        <p role="status" className="mt-3 text-xs leading-relaxed text-amber-200/90">
          Automatic clipboard access was blocked by your browser. You may select
          and copy the address above directly or use the Mailto link.
        </p>
      )}
    </div>
  );
}
