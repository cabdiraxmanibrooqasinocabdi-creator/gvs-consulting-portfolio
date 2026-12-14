"use client";

import type { CSSProperties, ReactNode } from "react";

interface TextRollProps {
  text: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Per-character 3D perspective split-flap roll (`.gvs-swap`).
 * Screen readers read clean continuous text via `.sr-only`;
 * visual staggered characters sit inside `aria-hidden="true"`.
 */
export function TextRoll({ text, className = "", children }: TextRollProps) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="sr-only">{children ?? text}</span>
      <span aria-hidden="true" className="gvs-swap select-none">
        {chars.map((char, idx) => {
          const display = char === " " ? "\u00A0" : char;
          return (
            <span
              key={`${idx}-${char}`}
              style={{ "--char-i": Math.min(idx, 20) } as CSSProperties}
              className="gvs-swap-char"
            >
              <span className="gvs-swap-front">{display}</span>
              <span className="gvs-swap-back">{display}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
