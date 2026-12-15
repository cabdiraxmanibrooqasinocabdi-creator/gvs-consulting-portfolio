"use client";

import { useState } from "react";

interface SystemsLayer {
  readonly id: "L01" | "L02" | "L03";
  readonly tier: string;
  readonly modules: readonly { readonly name: string; readonly spec: string }[];
}

const LAYERS: readonly SystemsLayer[] = [
  {
    id: "L01",
    tier: "CLIENT SURFACES",
    modules: [
      { name: "Multilingual Web", spec: "EN / SV / NL / AR · RTL" },
      { name: "Direct Booking", spec: "SSR · Schema Validation" },
      { name: "Web & Mobile Apps", spec: "iOS / Android / PWA" },
    ],
  },
  {
    id: "L02",
    tier: "OPERATIONAL CORE",
    modules: [
      { name: "Hotel Coordination", spec: "Rooms · Turnovers · Shifts" },
      { name: "Fleet & Dispatch", spec: "Routes · Rate Cards · Jobs" },
      { name: "Capacity Engine", spec: "Lead Time · Load Limits" },
    ],
  },
  {
    id: "L03",
    tier: "DATA & AUTOMATION",
    modules: [
      { name: "API Integrations", spec: "POS · Accounting · PMS" },
      { name: "Real-Time Sync", spec: "SMTP · Signed Webhooks" },
      { name: "Access & Audit", spec: "Role Rules · Zero Bloat" },
    ],
  },
];

/**
 * Interactive, unclipped architectural blueprint schematic for
 * 03 — Software Development (Systems, Websites & Apps).
 * Fits comfortably on 390px mobile screens AND expands cleanly on desktop.
 */
export function SystemsBlueprintPlate({ label }: { label?: string }) {
  const [activeLayer, setActiveLayer] = useState<"ALL" | "L01" | "L02" | "L03">(
    "ALL"
  );

  const visibleLayers =
    activeLayer === "ALL"
      ? LAYERS
      : LAYERS.filter((layer) => layer.id === activeLayer);

  return (
    <div
      dir="ltr"
      role="region"
      aria-label={
        label ??
        "Custom software, website, and application system architecture"
      }
      className="flex h-full w-full flex-col justify-between bg-pure p-4 sm:p-6 text-ink"
    >
      {/* Top Bar + Layer Focus Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em]">
        <span className="font-semibold text-forest">
          SYSTEM BLUEPRINT · GVS-ARCH
        </span>

        <div className="flex items-center gap-1.5" role="group" aria-label="Architecture layer view">
          {(["ALL", "L01", "L02", "L03"] as const).map((tab) => {
            const active = activeLayer === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveLayer(tab)}
                aria-pressed={active}
                className={`min-h-[28px] px-2 transition-colors ${
                  active
                    ? "bg-forest font-semibold text-canvas"
                    : "border border-hairline bg-canvas text-slate-sage hover:border-forest hover:text-forest"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Connected 3-Tier Matrix — unclipped at 390px and desktop */}
      <div className="my-3.5 space-y-2.5">
        {visibleLayers.map((layer) => (
          <div
            key={layer.id}
            className="border border-hairline bg-canvas p-2.5 sm:p-3 transition-colors"
          >
            <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em]">
              <span className="font-semibold text-forest">{layer.tier}</span>
              <span className="text-slate-sage">{layer.id}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {layer.modules.map((mod) => (
                <div
                  key={mod.name}
                  className="border border-hairline/80 bg-pure px-2 py-1.5 sm:px-2.5 sm:py-2"
                >
                  <p className="text-[10px] sm:text-[11px] font-semibold leading-tight text-ink">
                    {mod.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] sm:text-[9px] leading-tight text-leaf">
                    {mod.spec}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Spec Rule */}
      <div className="flex items-center justify-between border-t border-hairline pt-2.5 font-mono text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em] text-slate-sage">
        <span>TYPESCRIPT · NEXT.JS · API</span>
        <span className="font-semibold text-forest">BUILT IN-HOUSE</span>
      </div>
    </div>
  );
}
