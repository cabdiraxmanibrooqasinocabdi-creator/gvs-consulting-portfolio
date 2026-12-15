"use client";

import { useState } from "react";

type ProductTabId = "pms" | "dispatch" | "apps";

interface SystemsBlueprintPlateProps {
  label?: string;
}

const PRODUCT_TABS: ReadonlyArray<{
  id: ProductTabId;
  code: string;
  label: string;
}> = [
  { id: "pms", code: "01", label: "Hotel PMS" },
  { id: "dispatch", code: "02", label: "Fleet Dispatch" },
  { id: "apps", code: "03", label: "Web & Apps" },
];

/**
 * Interactive 3-tab software product canvas demonstrating live hospitality PMS,
 * clean-fleet dispatch telemetry, and multilingual web/mobile client platforms.
 */
export function SystemsBlueprintPlate({ label }: SystemsBlueprintPlateProps) {
  const [activeTab, setActiveTab] = useState<ProductTabId>("pms");

  return (
    <div
      role="region"
      aria-label={label ?? "GVS Software Systems interactive product canvas"}
      dir="ltr"
      className="flex w-full flex-col justify-between border border-hairline bg-pure p-3.5 text-left shadow-sm sm:p-5"
    >
      {/* Top Product Chrome Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 bg-forest"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
            {label ?? "GVS SYSTEMS · PRODUCT ARCHITECTURE"}
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-sage">
          BESPOKE BUILD · SPEC v9
        </span>
      </div>

      {/* Sharp 0px Mode Switcher */}
      <div
        role="group"
        aria-label="Select software system view"
        className="mt-3 grid grid-cols-3 gap-1.5"
      >
        {PRODUCT_TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 border px-2 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                isSelected
                  ? "border-forest bg-forest text-pure"
                  : "border-hairline bg-canvas text-slate-sage hover:border-forest hover:text-forest"
              }`}
            >
              <span className={isSelected ? "text-light-mint" : "text-leaf"}>
                {tab.code}
              </span>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Product Viewport */}
      <div className="mt-3 border border-hairline bg-canvas p-3 sm:p-4">
        {activeTab === "pms" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-hairline pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-sage">
                NORDIC HOSPITALITY SUITE // PMS CORE
              </span>
              <span className="border border-forest/20 bg-mint px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
                SYNCED
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="border border-hairline bg-pure p-2">
                <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-slate-sage">
                  Occupancy
                </span>
                <span className="mt-0.5 block font-serif text-lg leading-none text-forest sm:text-xl">
                  94%
                </span>
              </div>
              <div className="border border-hairline bg-pure p-2">
                <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-slate-sage">
                  Check-In
                </span>
                <span className="mt-0.5 block font-serif text-lg leading-none text-forest sm:text-xl">
                  2m 10s
                </span>
              </div>
              <div className="border border-hairline bg-pure p-2">
                <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-slate-sage">
                  Turnovers
                </span>
                <span className="mt-0.5 block font-serif text-lg leading-none text-forest sm:text-xl">
                  18 / 18
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              {[
                {
                  room: "Suite 204 · Courtyard",
                  meta: "Keyless Pass + Transfer",
                  status: "Ready",
                  pct: "100%",
                },
                {
                  room: "Suite 308 · Garden Wing",
                  meta: "Linen & Inspection",
                  status: "In Progress",
                  pct: "78%",
                },
                {
                  room: "Atrium Reception · Shift",
                  meta: "Evening Arrivals Queue",
                  status: "Active",
                  pct: "92%",
                },
              ].map((row) => (
                <div
                  key={row.room}
                  className="border border-hairline bg-pure px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-sans text-[11px] font-medium text-ink">
                        {row.room}
                      </p>
                      <p className="font-mono text-[9px] text-slate-sage">
                        {row.meta}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
                      {row.status}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 w-full bg-mist">
                    <div
                      className="h-1 bg-forest"
                      style={{ width: row.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "dispatch" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-hairline pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-sage">
                CLEAN-MOBILITY CORRIDOR // LIVE TELEMETRY
              </span>
              <span className="border border-forest/20 bg-mint px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
                3 EV UNITS
              </span>
            </div>

            <div className="border border-hairline bg-pure p-2">
              <svg
                viewBox="0 0 360 112"
                className="h-auto w-full"
                aria-hidden="true"
              >
                {/* Drafting gridlines */}
                <g stroke="rgba(18,56,40,0.08)" strokeWidth="1">
                  <line x1="0" y1="28" x2="360" y2="28" />
                  <line x1="0" y1="56" x2="360" y2="56" />
                  <line x1="0" y1="84" x2="360" y2="84" />
                  <line x1="90" y1="0" x2="90" y2="112" />
                  <line x1="180" y1="0" x2="180" y2="112" />
                  <line x1="270" y1="0" x2="270" y2="112" />
                </g>

                {/* Secondary feeder route */}
                <path
                  d="M 28 84 L 122 84 L 182 54 L 332 54"
                  fill="none"
                  stroke="rgba(18,56,40,0.32)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Primary dispatch corridor */}
                <path
                  d="M 28 32 L 136 32 L 182 54 L 274 54 L 332 28"
                  fill="none"
                  stroke="#123828"
                  strokeWidth="2.2"
                />

                {/* Terminal nodes */}
                <rect x="22" y="26" width="12" height="12" fill="#123828" />
                <text
                  x="22"
                  y="18"
                  fill="#495A50"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  DEPOT 01
                </text>

                <rect
                  x="130"
                  y="26"
                  width="10"
                  height="10"
                  fill="#FFFFFF"
                  stroke="#123828"
                  strokeWidth="1.8"
                />
                <text
                  x="118"
                  y="18"
                  fill="#495A50"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  NODE NORTH
                </text>

                {/* Active EV shuttle marker */}
                <circle
                  cx="228"
                  cy="54"
                  r="8"
                  fill="rgba(46,125,91,0.18)"
                />
                <circle cx="228" cy="54" r="4" fill="#123828" />
                <text
                  x="206"
                  y="73"
                  fill="#123828"
                  fontSize="7.5"
                  fontWeight="600"
                  fontFamily="monospace"
                >
                  EV-04 · 92% SOC
                </text>

                <rect x="326" y="22" width="12" height="12" fill="#2E7D5B" />
                <text
                  x="284"
                  y="16"
                  fill="#123828"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  HOTEL ATRIUM
                </text>
              </svg>
            </div>

            <div className="space-y-1.5">
              {[
                {
                  unit: "EV-04 · Airport -> Hotel",
                  meta: "Zero-Emission Shuttle · ETA 06m",
                  soc: "92% SOC",
                },
                {
                  unit: "EV-07 · City Logistics Ring",
                  meta: "Driver Manifest Digital Sign-Off",
                  soc: "84% SOC",
                },
              ].map((fleet) => (
                <div
                  key={fleet.unit}
                  className="flex items-center justify-between border border-hairline bg-pure px-2.5 py-2"
                >
                  <div>
                    <p className="font-sans text-[11px] font-medium text-ink">
                      {fleet.unit}
                    </p>
                    <p className="font-mono text-[9px] text-slate-sage">
                      {fleet.meta}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
                    {fleet.soc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "apps" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-hairline pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-sage">
                MULTILINGUAL WEB & MOBILE PLATFORM // 4 LOCALES
              </span>
              <span className="border border-forest/20 bg-mint px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
                EN · SV · NL · AR
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              {/* Desktop Editorial Browser Preview */}
              <div className="border border-hairline bg-pure p-2.5 sm:col-span-7">
                <div className="flex items-center justify-between border-b border-hairline pb-1.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-sage">
                    DESKTOP WEB PORTAL
                  </span>
                  <span className="font-mono text-[8px] text-forest">
                    RTL / LTR
                  </span>
                </div>
                <div className="mt-2 bg-forest p-2.5 text-pure">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-light-mint">
                    ( GVS ) ADVISORY
                  </span>
                  <p className="mt-1 font-serif text-sm leading-tight">
                    Structured capacity &amp; direct booking gateway.
                  </p>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="border border-hairline bg-canvas p-1.5">
                    <span className="block font-mono text-[8px] text-slate-sage">
                      DIRECT BOOKING
                    </span>
                    <span className="font-mono text-[10px] text-forest">
                      Zero Commission
                    </span>
                  </div>
                  <div className="border border-hairline bg-canvas p-1.5">
                    <span className="block font-mono text-[8px] text-slate-sage">
                      INQUIRY DESK
                    </span>
                    <span className="font-mono text-[10px] text-forest">
                      Encrypted API
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile PWA Guest & Field App Preview */}
              <div className="flex flex-col justify-between border border-forest bg-pure p-2.5 sm:col-span-5">
                <div className="flex items-center justify-between border-b border-hairline pb-1.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-forest">
                    MOBILE PWA
                  </span>
                  <span className="inline-block h-1.5 w-1.5 bg-leaf" />
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="bg-mist p-2">
                    <span className="block font-mono text-[8px] uppercase text-slate-sage">
                      DIGITAL KEY · SUITE 204
                    </span>
                    <span className="mt-0.5 block font-sans text-[11px] font-medium text-forest">
                      Tap at Atrium Desk
                    </span>
                  </div>
                  <div className="border border-hairline p-2">
                    <span className="block font-mono text-[8px] uppercase text-slate-sage">
                      SHUTTLE PICKUP
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] text-ink">
                      EV-04 · 14:30 CET
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Schematic Metadata */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-sage">
          Custom Internal Software · Websites · Mobile PWA
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
          Zero SaaS Bloat
        </span>
      </div>
    </div>
  );
}
