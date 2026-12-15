import React from "react";

export interface GvsLogoProps {
  variant?: "full" | "compact" | "monogram";
  tone?: "dark" | "light";
  className?: string;
  decorative?: boolean;
  label?: string;
}

/**
 * Calligraphic editorial oval seal & typography mark for GVS Consulting.
 * Styled after fine European editorial monographs — zero startup rounded boxes or diagonal arrows.
 */
export function GvsLogo({
  variant = "compact",
  tone = "dark",
  className = "",
  decorative = false,
  label = "GVS Consulting",
}: GvsLogoProps) {
  const a11yProps = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": label };

  const primary = tone === "light" ? "#F7F8F5" : "#123828";
  const accent = tone === "light" ? "#B4E0C9" : "#2E7D5B";
  const subtext = tone === "light" ? "#C6D9CE" : "#495A50";

  if (variant === "monogram") {
    return (
      <svg
        direction="ltr"
        viewBox="0 0 88 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...a11yProps}
      >
        <ellipse
          cx="44"
          cy="22"
          rx="42"
          ry="19.5"
          stroke={primary}
          strokeWidth="1.25"
        />
        <ellipse
          cx="44"
          cy="22"
          rx="38"
          ry="16"
          stroke={accent}
          strokeOpacity="0.45"
          strokeWidth="0.65"
        />
        <text
          x="44"
          y="27"
          textAnchor="middle"
          fill={primary}
          style={{
            fontFamily: "var(--font-display), 'Cormorant Garamond', Georgia, serif",
            fontSize: "19px",
            fontWeight: 400,
            letterSpacing: "0.14em",
          }}
        >
          GVS
        </text>
      </svg>
    );
  }

  if (variant === "full") {
    return (
      <svg
        direction="ltr"
        viewBox="0 0 280 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...a11yProps}
      >
        <ellipse
          cx="140"
          cy="30"
          rx="44"
          ry="21"
          stroke={primary}
          strokeWidth="1.25"
        />
        <ellipse
          cx="140"
          cy="30"
          rx="39.5"
          ry="17"
          stroke={accent}
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />
        <text
          x="140"
          y="36"
          textAnchor="middle"
          fill={primary}
          style={{
            fontFamily: "var(--font-display), 'Cormorant Garamond', Georgia, serif",
            fontSize: "20px",
            fontWeight: 400,
            letterSpacing: "0.14em",
          }}
        >
          GVS
        </text>
        <text
          x="140"
          y="80"
          textAnchor="middle"
          fill={primary}
          style={{
            fontFamily: "var(--font-display), 'Cormorant Garamond', Georgia, serif",
            fontSize: "28px",
            fontWeight: 400,
            letterSpacing: "0.04em",
          }}
        >
          GVS Consulting
        </text>
        <text
          x="140"
          y="101"
          textAnchor="middle"
          fill={subtext}
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: "9px",
            fontWeight: 500,
            letterSpacing: "0.28em",
          }}
        >
          ADVISORY &amp; SOFTWARE
        </text>
      </svg>
    );
  }

  return (
    <svg
      direction="ltr"
      viewBox="0 0 184 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...a11yProps}
    >
      <ellipse
        cx="29"
        cy="18"
        rx="27.5"
        ry="15"
        stroke={primary}
        strokeWidth="1.2"
      />
      <text
        x="29"
        y="22.5"
        textAnchor="middle"
        fill={primary}
        style={{
          fontFamily: "var(--font-display), 'Cormorant Garamond', Georgia, serif",
          fontSize: "14.5px",
          fontWeight: 400,
          letterSpacing: "0.12em",
        }}
      >
        GVS
      </text>
      <line
        x1="67"
        y1="8"
        x2="67"
        y2="28"
        stroke={primary}
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <text
        x="77"
        y="21.5"
        fill={subtext}
        style={{
          fontFamily: "var(--font-mono), ui-monospace, monospace",
          fontSize: "9.5px",
          fontWeight: 500,
          letterSpacing: "0.22em",
        }}
      >
        CONSULTING
      </text>
    </svg>
  );
}
