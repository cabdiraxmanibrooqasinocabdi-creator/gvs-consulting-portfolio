"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { CurtainImage } from "@/components/CurtainImage";

interface DitherInspectionPlateProps {
  children: ReactNode;
  className?: string;
}

/**
 * Monochrome architectural halftone/blueprint inspection lens wrapping an editorial plate
 * (MengTo/Skills: dither-ascii-ink-hover).
 * Supports pointer-centered aperture reveal on desktop and a keyboard/touch sibling toggle button.
 */
export function DitherInspectionPlate({
  children,
  className = "",
}: DitherInspectionPlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [lens, setLens] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setLens({ x, y });
    if (!hovering) setHovering(true);
  };

  const handlePointerLeave = () => {
    setHovering(false);
  };

  const showGrid = pinned || (hovering && !prefersReducedMotion);
  const maskStyle = pinned
    ? undefined
    : {
        maskImage: `radial-gradient(155px circle at ${lens.x}% ${lens.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0) 100%)`,
        WebkitMaskImage: `radial-gradient(155px circle at ${lens.x}% ${lens.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0) 100%)`,
      };

  return (
    <div className="space-y-2.5">
      <div
        data-cursor-label="INSPECT"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative overflow-hidden border border-hairline bg-mist ${className}`}
      >
        <CurtainImage className="h-full w-full">{children}</CurtainImage>

        {/* Monochrome architectural halftone & coordinate registration grid overlay */}
        <div
          aria-hidden="true"
          style={maskStyle}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            showGrid ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-ink/35 mix-blend-multiply" />
          <svg
            width="100%"
            height="100%"
            className="absolute inset-0 h-full w-full text-canvas/75"
          >
            <defs>
              <pattern
                id="gvs-halftone-grid"
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="0.85" fill="currentColor" opacity="0.65" />
                <path
                  d="M18 0H0V18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.4"
                  opacity="0.28"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gvs-halftone-grid)" />
            <line
              x1="33.33%"
              y1="0"
              x2="33.33%"
              y2="100%"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 4"
              opacity="0.55"
            />
            <line
              x1="66.66%"
              y1="0"
              x2="66.66%"
              y2="100%"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 4"
              opacity="0.55"
            />
            <line
              x1="0"
              y1="50%"
              x2="100%"
              y2="50%"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 4"
              opacity="0.55"
            />
          </svg>
          <div className="absolute left-3 top-3 font-mono text-[9px] uppercase tracking-[0.18em] text-canvas">
            FIG. 02 · PLATE REGISTRATION
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-[0.18em] text-canvas">
            SCALE 1:100 · MONOCHROME
          </div>
        </div>
      </div>

      {/* Sibling keyboard & touch toggle (never nested inside an interactive image or role="img") */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-sage">
          PLATE 02 — ARCHITECTURAL STUDY
        </span>
        <button
          type="button"
          aria-pressed={pinned}
          onClick={() => setPinned((prev) => !prev)}
          className={`inline-flex min-h-[44px] items-center border px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
            pinned
              ? "border-forest bg-forest text-canvas"
              : "border-hairline bg-pure text-forest hover:border-forest"
          }`}
        >
          {pinned ? "PHOTO PLATE" : "BLUEPRINT GRID"}
        </button>
      </div>
    </div>
  );
}
