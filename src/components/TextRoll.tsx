"use client";

import type { ReactNode } from "react";

interface TextRollProps {
  text: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Dual-layer CSS vertical text roll for navigation links and CTAs.
 * Visual duplicate is hidden from assistive technology to prevent double reading.
 */
export function TextRoll({ text, className = "", children }: TextRollProps) {
  return (
    <span className={`gvs-roll-root ${className}`}>
      <span className="gvs-roll-track">
        <span className="gvs-roll-primary">{children ?? text}</span>
        <span
          aria-hidden="true"
          className="gvs-roll-secondary select-none"
        >
          {text}
        </span>
      </span>
    </span>
  );
}
