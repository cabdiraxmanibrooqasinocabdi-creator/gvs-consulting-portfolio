"use client";

import { useId } from "react";

interface PerspectiveGridProps {
  variant?: "hero" | "band" | "deep";
  className?: string;
}

/**
 * Subtle converging architectural perspective wireframe.
 * Uses unique SVG gradient IDs via `useId()` to prevent ID collisions across sections.
 */
export function PerspectiveGrid({
  variant = "hero",
  className = "",
}: PerspectiveGridProps) {
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");
  const gradId = `gvs-grid-fade-${variant}-${safeId}`;
  const opacityClass =
    variant === "deep"
      ? "opacity-[0.22]"
      : variant === "band"
        ? "opacity-[0.26]"
        : "opacity-[0.34]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${opacityClass} ${className}`}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#E5C878" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#E5C878" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#E5C878" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Converging architectural perspective lines */}
        <g stroke={`url(#${gradId})`} strokeWidth="1" fill="none">
          {[0, 180, 360, 540, 720, 900, 1080, 1260, 1440].map((x) => (
            <line
              key={`top-${x}`}
              x1={720}
              y1={variant === "band" ? 450 : 310}
              x2={x}
              y2={0}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {[0, 180, 360, 540, 720, 900, 1080, 1260, 1440].map((x) => (
            <line
              key={`bottom-${x}`}
              x1={720}
              y1={variant === "band" ? 450 : 310}
              x2={x}
              y2={900}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {/* Concentric receding architectural datum frames */}
          <rect
            x="240"
            y="140"
            width="960"
            height="620"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="420"
            y="220"
            width="600"
            height="420"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="580"
            y="270"
            width="280"
            height="200"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
}
