"use client";

import { useState } from "react";

type LensPreset = "customer" | "balanced" | "leadership";

interface PerspectiveSpec {
  id: Exclude<LensPreset, "balanced">;
  index: string;
  label: string;
  question: string;
  focusPoints: readonly string[];
}

const CUSTOMER_PERSPECTIVE: PerspectiveSpec = {
  id: "customer",
  index: "01",
  label: "Customer Perspective",
  question: "Where does friction appear in the experience, value clarity, or delivery?",
  focusPoints: [
    "Perceived value & market positioning",
    "Buying friction & service consistency",
    "Unmet demand & retention signals",
  ],
};

const LEADERSHIP_PERSPECTIVE: PerspectiveSpec = {
  id: "leadership",
  index: "02",
  label: "Leadership Perspective",
  question: "Where do internal structure, cost, and systems constrain execution?",
  focusPoints: [
    "Operational bottlenecks & workflow design",
    "Margin discipline & resource allocation",
    "Scalable systems & expansion readiness",
  ],
};

/**
 * Interactive Dual-Perspective Lens inside Chapter 04's Obsidian band.
 * Lets visitors shift smoothly between Customer Perspective, Combined Synthesis,
 * and Leadership Perspective via preset buttons or an accessible balance slider.
 */
export function DualPerspectiveLens() {
  const [balance, setBalance] = useState<number>(50);

  const activePreset: LensPreset =
    balance <= 25 ? "customer" : balance >= 75 ? "leadership" : "balanced";

  const customerWeight = Math.max(0.38, 1 - Math.max(0, (balance - 50) / 50) * 0.62);
  const leadershipWeight = Math.max(0.38, 1 - Math.max(0, (50 - balance) / 50) * 0.62);

  return (
    <div className="mt-14 border-t border-canvas/15 pt-10">
      {/* Controls Row */}
      <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Perspective lens presets"
          className="grid w-full grid-cols-3 gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] sm:inline-flex sm:w-auto sm:text-[10px] sm:tracking-[0.16em]"
        >
          {(
            [
              { id: "customer", short: "Customer", full: "Customer View", value: 10 },
              { id: "balanced", short: "Combined", full: "Combined Synthesis", value: 50 },
              { id: "leadership", short: "Leadership", full: "Leadership View", value: 90 },
            ] as const
          ).map((preset) => {
            const selected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-label={preset.full}
                aria-pressed={selected}
                onClick={() => setBalance(preset.value)}
                className={`min-h-[44px] border px-2 py-2 text-center transition-colors sm:px-3.5 ${
                  selected
                    ? "border-canvas bg-canvas font-semibold text-forest"
                    : "border-canvas/25 text-[#D4D6D2] hover:border-canvas/60 hover:text-canvas"
                }`}
              >
                <span className="sm:hidden">{preset.short}</span>
                <span className="hidden sm:inline">{preset.full}</span>
              </button>
            );
          })}
        </div>

        <div className="flex min-h-[44px] w-full items-center gap-3 sm:w-auto sm:min-w-[260px]">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#D4D6D2]">
            LENS
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={balance}
            onChange={(e) => setBalance(Number(e.target.value))}
            aria-label="Balance between customer perspective and leadership perspective"
            className="h-6 flex-1 cursor-pointer accent-[#F6F6F4]"
          />
          <span className="w-12 text-end font-mono text-[9.5px] tabular-nums text-[#D4D6D2]">
            {100 - balance}/{balance}
          </span>
        </div>
      </div>

      {/* Illuminated Split Comparison Track */}
      <div className="relative mt-7 overflow-hidden border-y border-canvas/15">
        {/* Moving optical divider hairline on desktop */}
        <span
          aria-hidden="true"
          style={{ left: `${balance}%` }}
          className="pointer-events-none absolute inset-y-0 hidden w-px bg-canvas/35 transition-[left] duration-200 lg:block"
        />

        <div className="grid divide-y divide-canvas/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {[
            { spec: CUSTOMER_PERSPECTIVE, weight: customerWeight },
            { spec: LEADERSHIP_PERSPECTIVE, weight: leadershipWeight },
          ].map(({ spec, weight }) => (
            <div
              key={spec.id}
              style={{ opacity: weight }}
              className="py-7 transition-opacity duration-200 lg:px-8 lg:first:ps-0 lg:last:pe-0"
            >
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D6D2]">
                <span className="font-semibold text-canvas">{spec.index}</span>
                <span>—</span>
                <span>{spec.label}</span>
              </div>

              <p className="mt-3 font-display text-2xl leading-[1.2] text-canvas sm:text-[1.65rem]">
                {spec.question}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[#D4D6D2]">
                {spec.focusPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1 w-1 shrink-0 bg-canvas/70"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
