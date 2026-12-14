import React from "react";

export interface GvsLogoProps {
  variant?: "full" | "compact" | "monogram";
  tone?: "dark" | "light";
  className?: string;
  decorative?: boolean;
  label?: string;
}

/**
 * Bespoke architectural vector mark & lockup for GVS Consulting.
 * Built around an ascending twin-pathway & stylized botanical leaf/compass crest
 * rendered in Deep Forest Green (`#123828` / `#2E7D5B`) on daylight white surfaces,
 * or crisp Ivory (`#FAFBF9` / `#B4E0C9`) on dark forest-green surfaces.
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

  const primary = tone === "light" ? "#FAFBF9" : "#123828";
  const accent = tone === "light" ? "#98D4B4" : "#2E7D5B";
  const subtext = tone === "light" ? "#C8DDD2" : "#4B5D53";

  if (variant === "monogram") {
    return (
      <svg
        direction="ltr"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...a11yProps}
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="14"
          stroke={primary}
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        {/* Outer G architectural curve opening upward into a pathway */}
        <path
          d="M44 21C41 16.5 35.8 14 29.8 14C19.6 14 13 21.8 13 32C13 42.2 19.6 50 30.2 50C38.6 50 45.4 44.2 46.8 35.6H31.5"
          stroke={primary}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Rising diagonal pathway & leaf node */}
        <path
          d="M27.5 35.6L46.5 16.6"
          stroke={accent}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="48.5" cy="14.6" r="2.7" fill={accent} />
      </svg>
    );
  }

  if (variant === "full") {
    return (
      <svg
        direction="ltr"
        viewBox="0 0 300 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...a11yProps}
      >
        {/* Centered Emblem */}
        <g transform="translate(124, 6)">
          <rect
            x="2"
            y="2"
            width="48"
            height="48"
            rx="12"
            stroke={primary}
            strokeOpacity="0.2"
            strokeWidth="1.25"
          />
          <path
            d="M35.5 17C33 13.5 29 11.5 24.4 11.5C16.6 11.5 11.5 17.5 11.5 25.5C11.5 33.5 16.6 39.5 24.8 39.5C31.2 39.5 36.4 35 37.5 28.4H25.8"
            stroke={primary}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 28.4L37.5 13.4"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="39" cy="12" r="2.2" fill={accent} />
        </g>

        <text
          x="150"
          y="85"
          textAnchor="middle"
          fill={primary}
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontSize: "27px",
            fontWeight: 500,
            letterSpacing: "0.22em",
          }}
        >
          GVS CONSULTING
        </text>
        <text
          x="150"
          y="105"
          textAnchor="middle"
          fill={subtext}
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: "9.5px",
            fontWeight: 500,
            letterSpacing: "0.3em",
          }}
        >
          ADVISORY &amp; SYSTEMS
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
      <rect
        x="1"
        y="2"
        width="32"
        height="32"
        rx="8.5"
        fill={tone === "light" ? "rgba(250,251,249,0.08)" : "#F1F5F2"}
        stroke={primary}
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <path
        d="M23.6 12.6C22 10.4 19.3 9.2 16.4 9.2C11.4 9.2 8.2 13 8.2 18C8.2 23 11.4 26.8 16.6 26.8C20.8 26.8 24.2 23.9 24.8 19.6H17.2"
        stroke={primary}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 19.6L25 10"
        stroke={accent}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="26.1" cy="8.9" r="1.7" fill={accent} />

      <text
        x="43"
        y="19"
        fill={primary}
        style={{
          fontFamily: "var(--font-sans), system-ui, sans-serif",
          fontSize: "13.5px",
          fontWeight: 700,
          letterSpacing: "0.14em",
        }}
      >
        GVS
      </text>
      <text
        x="43"
        y="29.5"
        fill={subtext}
        style={{
          fontFamily: "var(--font-mono), ui-monospace, monospace",
          fontSize: "8px",
          fontWeight: 500,
          letterSpacing: "0.24em",
        }}
      >
        CONSULTING
      </text>
    </svg>
  );
}
