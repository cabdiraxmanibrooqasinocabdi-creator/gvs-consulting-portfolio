"use client";

/**
 * Architectural systems schematic for 03 — Software Development (Systems, Websites & Apps).
 * Rendered directly in crisp vector hairline geometry and tabular monospace rather than CGI stock art.
 */
export function SystemsBlueprintPlate({ label }: { label?: string }) {
  const layers = [
    {
      index: "L01",
      tier: "CLIENT SURFACES",
      modules: [
        { name: "Multilingual Web", spec: "EN / SV / NL / AR · RTL" },
        { name: "Direct Booking & Intake", spec: "SSR · Schema Validation" },
        { name: "Web & Mobile Apps", spec: "iOS / Android / PWA" },
      ],
    },
    {
      index: "L02",
      tier: "OPERATIONAL CORE",
      modules: [
        { name: "Hotel Coordination", spec: "Rooms · Turnovers · Shifts" },
        { name: "Fleet & Dispatch", spec: "Routes · Rate Cards · Jobs" },
        { name: "Capacity Engine", spec: "Lead Time · Load Limits" },
      ],
    },
    {
      index: "L03",
      tier: "DATA & AUTOMATION",
      modules: [
        { name: "API Integrations", spec: "POS · Accounting · PMS" },
        { name: "Real-Time Sync", spec: "SMTP · Signed Webhooks" },
        { name: "Access & Audit", spec: "Role Rules · Zero Bloat" },
      ],
    },
  ] as const;

  return (
    <div
      dir="ltr"
      role="img"
      aria-label={label ?? "Custom software, website, and application system architecture"}
      className="flex h-full w-full flex-col justify-between bg-pure p-5 sm:p-7 text-ink"
    >
      {/* Top Technical Spec Rule */}
      <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-sage">
        <span className="text-forest font-semibold">SYSTEM BLUEPRINT · GVS-ARCH</span>
        <span>WEB · PORTALS · APPS</span>
      </div>

      {/* Three Connected Architecture Layers */}
      <div className="my-4 space-y-3">
        {layers.map((layer) => (
          <div
            key={layer.index}
            className="border border-hairline bg-canvas p-3 sm:p-3.5"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-forest">{layer.tier}</span>
              <span className="text-slate-sage">{layer.index}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {layer.modules.map((mod) => (
                <div
                  key={mod.name}
                  className="border border-hairline/80 bg-pure px-2.5 py-2"
                >
                  <p className="text-[11px] font-semibold leading-tight text-ink">
                    {mod.name}
                  </p>
                  <p className="mt-1 font-mono text-[9px] text-leaf">
                    {mod.spec}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Spec Strip */}
      <div className="flex items-center justify-between border-t border-hairline pt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-sage">
        <span>TYPESCRIPT · NEXT.JS · API</span>
        <span className="text-forest">BUILT IN-HOUSE</span>
      </div>
    </div>
  );
}
