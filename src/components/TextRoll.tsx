"use client";

import type { CSSProperties, ReactNode } from "react";

interface TextRollProps {
  text: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Per-character 3D split-flap roll (`.gvs-swap`) for Latin scripts,
 * gracefully flattening to continuous typography when rendering connected Arabic script.
 */
export function TextRoll({ text, className = "", children }: TextRollProps) {
  const hasArabic = /[\u0600-\u06FF]/.test(text);

  if (hasArabic) {
    return (
      <span className={`inline-flex items-center transition-colors duration-200 ${className}`}>
        <span>{children ?? text}</span>
      </span>
    );
  }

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
