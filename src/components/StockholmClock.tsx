"use client";

import { useEffect, useState } from "react";

const TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Stockholm",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const OFFSET_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Stockholm",
  timeZoneName: "shortOffset",
});

/**
 * Formats Europe/Stockholm time deterministically as `STO HH:MM CET` or `STO HH:MM CEST`,
 * avoiding environment-specific ICU short timezone name quirks.
 */
export function formatStockholmClock(date: Date = new Date()): string {
  const timePart = TIME_FORMATTER.format(date);
  const offsetParts = OFFSET_FORMATTER.formatToParts(date);
  const offsetName =
    offsetParts.find((part) => part.type === "timeZoneName")?.value ?? "";
  const zone = offsetName.includes("+2") || offsetName.includes("+02")
    ? "CEST"
    : "CET";
  return `STO ${timePart} ${zone}`;
}

// Shared module-level tick subscription so header, hero, and footer stay synchronized
const listeners = new Set<() => void>();
let intervalId: number | null = null;

function subscribeClock(listener: () => void): () => void {
  listeners.add(listener);
  if (intervalId === null && typeof window !== "undefined") {
    intervalId = window.setInterval(() => {
      for (const fn of listeners) {
        fn();
      }
    }, 15_000);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

interface StockholmClockProps {
  className?: string;
}

export function StockholmClock({ className = "" }: StockholmClockProps) {
  const [label, setLabel] = useState<string>(() => formatStockholmClock());

  useEffect(() => {
    setLabel(formatStockholmClock());
    return subscribeClock(() => {
      setLabel(formatStockholmClock());
    });
  }, []);

  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-[0.2em] tabular-nums ${className}`}
      aria-label="Current local time in Stockholm, Sweden"
      suppressHydrationWarning
    >
      {label}
    </span>
  );
}
