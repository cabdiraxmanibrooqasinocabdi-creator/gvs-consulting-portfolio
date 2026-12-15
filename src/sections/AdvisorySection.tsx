"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const prefersReducedMotion = useReducedMotion();
  const [expandedNumber, setExpandedNumber] = useState<string | null>(
    services[0]?.number ?? null
  );

  return (
    <section
      id="advisory"
      aria-labelledby="advisory-heading"
      className="border-t border-hairline bg-canvas py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 sm:mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              <span className="font-semibold text-forest">04</span>
              <span>—</span>
              <span>SERVICES</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="advisory-heading"
              lines={[title]}
              className="font-display text-[clamp(2.05rem,4.1vw,3.65rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <p className="text-base leading-relaxed text-slate-sage lg:col-span-5">
            {intro}
          </p>
        </div>

        {/* Clean Unboxed Ledger Accordion Rows */}
        <div className="divide-y divide-hairline border-y border-hairline bg-pure px-5 sm:px-8">
          {services.map((service) => {
            const isExpanded = expandedNumber === service.number;
            const panelId = `advisory-panel-${service.number}`;
            return (
              <div
                key={service.number}
                className={`py-6 sm:py-7 transition-all duration-300 ${
                  isExpanded
                    ? "border-s-2 border-forest ps-4 sm:ps-6"
                    : "ps-0"
                }`}
              >
                <button
                  type="button"
                  aria-label={service.title}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedNumber(isExpanded ? null : service.number)
                  }
                  className="flex w-full items-start justify-between gap-4 sm:gap-6 text-start"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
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
                    aria-hidden="true"
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border font-mono text-base transition-colors ${
                      isExpanded
                        ? "border-forest bg-forest text-canvas"
                        : "border-hairline text-forest hover:border-forest"
                    }`}
                  >
                    {isExpanded ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 grid gap-4 border-t border-hairline pt-5 sm:ms-12 lg:grid-cols-12">
                        <p className="text-sm leading-relaxed text-slate-sage lg:col-span-6">
                          {service.triggers}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-forest lg:col-span-6 lg:justify-end">
                          {service.focusAreas.map((area, idx) => (
                            <span
                              key={area}
                              className="inline-flex items-center gap-4"
                            >
                              {idx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className="text-forest/30"
                                >
                                  /
                                </span>
                              )}
                              <span>{area}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Architectural 3-Column Process Table */}
        <div className="mt-14 sm:mt-16">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-2xl sm:text-3xl text-ink">
              {processHeading}
            </h3>
            <p className="max-w-lg text-sm text-slate-sage">{processIntro}</p>
          </div>

          <div className="grid border border-hairline bg-pure md:grid-cols-3 md:divide-x md:divide-hairline">
            {processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="border-b border-hairline p-6 sm:p-8 last:border-b-0 md:border-b-0"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                  {step.stepNumber}
                </span>
                <h4 className="mt-4 font-display text-2xl text-ink">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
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
