"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { TiltGlarePlate } from "@/components/TiltGlarePlate";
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

  const toggleService = (number: string) => {
    setExpandedNumber((prev) => (prev === number ? null : number));
  };

  return (
    <section
      id="advisory"
      aria-labelledby="advisory-heading"
      className="relative overflow-hidden border-b border-hairline bg-obsidian py-24 sm:py-28 lg:py-36"
    >
      <PerspectiveGrid variant="deep" />

      <div className="relative z-10 mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        {/* Colossal Display Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 gap-8 pb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
              <span className="border border-hairline px-2 py-0.5">04</span>
              <span>ADVISORY</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="advisory-heading"
              lines={[title]}
              splitBy="chars"
              className="font-sans text-[clamp(2.5rem,7.8vw,7.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ivory"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone sm:text-base">
              {intro}
            </p>
          </div>
        </motion.div>

        {/* Monumental Full-Width Hairline Service Rows with Smooth Accordion & Gold Active Rail */}
        <div className="divide-y divide-hairline border-y border-hairline">
          {services.map((service) => {
            const isExpanded = expandedNumber === service.number;
            const panelId = `service-panel-${service.number}`;
            const triggerId = `service-trigger-${service.number}`;

            return (
              <div
                key={service.number}
                className={`group relative transition-colors duration-300 ${
                  isExpanded ? "bg-elevated/65" : "hover:bg-elevated/45"
                }`}
              >
                {isExpanded && (
                  <motion.span
                    layoutId="advisory-active-rail"
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[2px] bg-gold"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}

                <div className="grid grid-cols-1 gap-5 px-2 py-9 sm:px-4 sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-8">
                  {/* Index */}
                  <div className="flex items-center justify-between lg:col-span-1">
                    <span className="font-mono text-xs tracking-[0.24em] text-gold">
                      {service.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleService(service.number)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${service.title}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-hairline text-gold transition-colors hover:border-gold lg:hidden"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Bold Extra-Bold Display Service Title */}
                  <div className="lg:col-span-5">
                    <button
                      id={triggerId}
                      type="button"
                      data-reticle-box
                      onClick={() => toggleService(service.number)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="px-1 text-left font-sans text-2xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-ivory transition-colors group-hover:text-gold sm:text-3xl lg:text-[2.1rem]"
                    >
                      {service.title}
                    </button>
                  </div>

                  {/* Description, Tags & Animated Expandable Scope */}
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-stone sm:text-base">
                      {service.description}
                    </p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                      {service.focusAreas.join(" · ")}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, height: "auto" }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          {/* Margins & hairline placed on inner wrapper to keep height animation jitter-free */}
                          <div className="mt-5 border-t border-hairline pt-4">
                            <p className="text-sm leading-relaxed text-ivory/90">
                              {service.triggers}
                            </p>
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {service.focusAreas.map((area) => (
                                <li
                                  key={area}
                                  className="border border-hairline bg-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold"
                                >
                                  {area}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Desktop Toggle */}
                  <div className="hidden justify-end lg:col-span-1 lg:flex">
                    <button
                      type="button"
                      onClick={() => toggleService(service.number)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${service.title}`}
                      className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-stone transition-colors hover:border-gold hover:text-gold"
                    >
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-200 ${
                          isExpanded ? "rotate-90 text-gold" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* How We Work — Staggered 3-Step Engagement Architecture */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
                ENGAGEMENT CADENCE
              </p>
              <h3 className="font-sans text-3xl font-bold uppercase tracking-[-0.02em] text-ivory sm:text-4xl">
                {processHeading}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-stone">
              {processIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 border border-hairline bg-obsidian/80 backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-hairline">
            {processSteps.map((step, idx) => (
              <TiltGlarePlate key={step.stepNumber} maxTilt={2.2} className="h-full">
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full border-b border-hairline p-7 last:border-b-0 sm:p-8 md:border-b-0"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                    {step.stepNumber}
                  </p>
                  <h4 className="mt-4 font-serif text-2xl font-normal text-ivory">
                    {step.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {step.description}
                  </p>
                </motion.div>
              </TiltGlarePlate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
