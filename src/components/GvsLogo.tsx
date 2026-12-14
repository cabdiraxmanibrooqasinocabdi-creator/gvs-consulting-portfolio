import React from "react";

export interface GvsLogoProps {
  variant?: "monogram" | "compact";
  className?: string;
  decorative?: boolean;
  label?: string;
}

/**
 * Reusable vector brand mark for GVS Consulting.
 * - "monogram": Editorial serif GVS crest with hairline gold divider and wide-tracked wordmark.
 * - "compact": Crisp legible GVS mark for sticky navigation and mobile drawers.
 */
export function GvsLogo({
  variant = "compact",
  className = "",
  decorative = false,
  label = "GVS Consulting",
}: GvsLogoProps) {
  const a11yProps = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": label };

  if (variant === "monogram") {
    return (
      <svg
        viewBox="0 0 320 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...a11yProps}
      >
        {/* Subtle architectural corner ticks */}
        <path
          d="M16 28V12H32M288 12H304V28M16 120V136H32M288 136H304V120"
          stroke="#E5C878"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        {/* Primary editorial serif GVS monogram */}
        <text
          x="160"
          y="78"
          textAnchor="middle"
          fill="#E5C878"
          style={{
            fontFamily: "var(--font-serif), Georgia, 'Times New Roman', serif",
            fontSize: "66px",
            fontWeight: 500,
            letterSpacing: "0.18em",
          }}
        >
          GVS
        </text>
        {/* Hairline champagne-gold divider */}
        <line
          x1="44"
          y1="96"
          x2="276"
          y2="96"
          stroke="#E5C878"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        {/* Wide-tracked wordmark beneath */}
        <text
          x="160"
          y="120"
          textAnchor="middle"
          fill="#F4F1EA"
          fillOpacity="0.88"
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.42em",
          }}
        >
          GVS CONSULTING
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...a11yProps}
    >
      <rect
        x="0.75"
        y="0.75"
        width="86.5"
        height="30.5"
        stroke="#E5C878"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <text
        x="44"
        y="22.5"
        textAnchor="middle"
        fill="#E5C878"
        style={{
          fontFamily: "var(--font-serif), Georgia, 'Times New Roman', serif",
          fontSize: "20px",
          fontWeight: 600,
          letterSpacing: "0.18em",
        }}
      >
        GVS
      </text>
    </svg>
  );
}
