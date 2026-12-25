"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { IndustriesSectionContent } from "@/types/gvs";

interface IndustriesSectionProps {
  industries: IndustriesSectionContent;
}

/**
 * Chapter 05 — Industry Applications: Demonstrates how GVS Consulting's
 * industry-agnostic strategy, operations, and problem-solving framework applies
 * across 7 example sectors without positioning around any single vertical.
 */
export function IndustriesSection({ industries }: IndustriesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedNumber, setExpandedNumber] = useState<string | null>(
    industries.items[0]?.number ?? null
  );

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-t border-hairline bg-pure py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 grid gap-6 lg:mb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              <span className="font-semibold text-forest">05</span>
              <span>—</span>
              <span>{industries.eyebrow}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="industries-heading"
              lines={[industries.title]}
              className="font-display text-[clamp(2.05rem,4vw,3.55rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.1} className="space-y-2.5 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage">
              {industries.intro}
            </p>
            <p className="border-s border-hairline-strong ps-3 font-mono text-[11px] leading-relaxed text-slate-sage">
              {industries.disclaimer}
            </p>
          </ScrollReveal>
        </div>

        {/* 7 Interactive Sector Rows */}
        <div className="divide-y divide-hairline border-y border-hairline bg-canvas px-2 sm:px-6">
          {industries.items.map((sector, idx) => {
            const isExpanded = expandedNumber === sector.number;
            const panelId = `industry-panel-${sector.number}`;
            return (
              <ScrollReveal
                key={sector.id}
                delay={Math.min(idx * 0.035, 0.2)}
                yOffset={14}
                className={`my-1 px-3 py-5 transition-all duration-300 sm:px-6 sm:py-7 ${
                  isExpanded
                    ? "gvs-shadow-sm border border-s-2 border-hairline border-s-forest bg-pure"
                    : "bg-transparent"
                }`}
              >
                <button
                  type="button"
                  aria-label={sector.name}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedNumber(isExpanded ? null : sector.number)
                  }
                  className="flex w-full items-start justify-between gap-4 text-start sm:gap-6"
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-leaf">
                      SECTOR {sector.number} / {String(industries.items.length).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-ink sm:text-3xl">
                        {sector.name}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base">
                        {sector.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border font-mono text-base transition-colors ${
                      isExpanded
                        ? "border-forest bg-forest text-canvas"
                        : "border-hairline bg-pure text-forest hover:border-forest"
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
                          {sector.illustrativeChallenges}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-forest lg:col-span-6 lg:justify-end">
                          {sector.methodologyApplication.map((app) => (
                            <span
                              key={app}
                              className="border border-hairline bg-canvas px-2.5 py-1"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
