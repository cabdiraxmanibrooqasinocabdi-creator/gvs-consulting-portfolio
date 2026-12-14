"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import type { AdvisoryService, WorkProcessStep } from "@/types/gvs";

interface AdvisorySectionProps {
  title: string;
  intro: string;
  services: readonly AdvisoryService[];
  processHeading: string;
  processIntro: string;
  processSteps: readonly WorkProcessStep[];
}

export function AdvisorySection({
  title,
  intro,
  services,
  processHeading,
  processIntro,
  processSteps,
}: AdvisorySectionProps) {
  const [expandedNumber, setExpandedNumber] = useState<string | null>(
    services[0]?.number ?? null
  );

  return (
    <section
      id="advisory"
      aria-labelledby="advisory-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-leaf mb-3">
              <span className="font-semibold text-forest">04</span>
              <span>—</span>
              <span>SERVICES</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="advisory-heading"
              lines={[title]}
              className="font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <p className="text-base leading-relaxed text-slate-sage lg:col-span-5">
            {intro}
          </p>
        </div>

        {/* Clean Expandable Rows */}
        <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-pure shadow-sm">
          {services.map((service) => {
            const isExpanded = expandedNumber === service.number;
            const panelId = `advisory-panel-${service.number}`;
            return (
              <div key={service.number} className="p-6 sm:p-8">
                <button
                  type="button"
                  aria-label={service.title}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedNumber(isExpanded ? null : service.number)
                  }
                  className="flex w-full items-start justify-between gap-4 text-start"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-xs font-semibold text-leaf">
                      {service.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-sage">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-forest transition-transform duration-300 ${
                      isExpanded ? "rotate-180 bg-forest text-canvas" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="mt-5 grid gap-4 border-t border-hairline pt-5 sm:ms-10 lg:grid-cols-12"
                  >
                    <p className="text-sm leading-relaxed text-slate-sage lg:col-span-6">
                      {service.triggers}
                    </p>
                    <div className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end">
                      {service.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center rounded-full bg-mint px-3.5 py-1.5 text-xs font-medium text-forest"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3 Clear Steps */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-2xl sm:text-3xl text-ink">
              {processHeading}
            </h3>
            <p className="max-w-lg text-sm text-slate-sage">{processIntro}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-2xl border border-hairline bg-mist/60 p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest font-mono text-xs font-semibold text-canvas">
                  {step.stepNumber}
                </span>
                <h4 className="mt-4 font-display text-2xl text-ink">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-sage">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
