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
 * Chapter 05 — Industry Applications (v13 Geist-Style Unboxed Hairline Ledger):
 * Pure 1px editorial accordions demonstrating broad cross-industry application
 * without nested card chrome or single-vertical stereotyping.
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
      className="border-t border-hairline bg-pure py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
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
              className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.08} className="space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage">
              {industries.intro}
            </p>
            <p className="border-s border-hairline-strong ps-3.5 font-mono text-[11px] leading-relaxed text-slate-sage">
              {industries.disclaimer}
            </p>
          </ScrollReveal>
        </div>

        {/* Pure Unboxed Geist-Style Hairline Sector Ledger */}
        <div className="divide-y divide-hairline border-y border-hairline-strong">
          {industries.items.map((sector, idx) => {
            const isExpanded = expandedNumber === sector.number;
            const panelId = `industry-panel-${sector.number}`;
            return (
              <ScrollReveal
                key={sector.id}
                delay={Math.min(idx * 0.03, 0.18)}
                yOffset={12}
                className="py-6 sm:py-8"
              >
                <button
                  type="button"
                  aria-label={sector.name}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedNumber(isExpanded ? null : sector.number)
                  }
                  className="group flex w-full items-start justify-between gap-4 text-start sm:gap-8"
                >
                  <div className="grid flex-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-leaf tabular-nums sm:col-span-2">
                      {sector.number} / {String(industries.items.length).padStart(2, "0")}
                    </span>

                    <div className="sm:col-span-10">
                      <h3
                        className={`font-display text-2xl transition-colors sm:text-[2.1rem] ${
                          isExpanded
                            ? "italic text-forest"
                            : "text-ink group-hover:text-forest"
                        }`}
                      >
                        {sector.name}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base">
                        {sector.summary}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border font-mono text-base transition-colors ${
                      isExpanded
                        ? "border-forest bg-forest text-canvas"
                        : "border-hairline text-forest group-hover:border-forest"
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
                      <div className="mt-6 grid gap-5 border-t border-hairline pt-6 sm:grid-cols-12">
                        <div className="hidden sm:col-span-2 sm:block" />
                        <p className="text-sm leading-relaxed text-slate-sage sm:col-span-5">
                          {sector.illustrativeChallenges}
                        </p>
                        <div className="flex flex-wrap items-start gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-forest sm:col-span-5 sm:justify-end">
                          {sector.methodologyApplication.map((app) => (
                            <span
                              key={app}
                              className="border-b border-forest/35 pb-0.5 pe-1"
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
