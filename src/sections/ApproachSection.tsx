"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import type { ApproachSectionContent } from "@/types/gvs";

interface ApproachSectionProps {
  approach: ApproachSectionContent;
}

/**
 * Chapter 04 — Our Approach:
 * 1. Obsidian Dual-Perspective Philosophy band with scroll-driven text contrast reveal.
 * 2. Five-stage analytical timeline (01 UNDERSTAND through 05 EVALUATE & DEVELOP)
 *    with a continuous GPU scaleY progress spine on both mobile and desktop.
 * 3. Value-Oriented Commercial Model structured folio.
 */
export function ApproachSection({ approach }: ApproachSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const philosophyRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: philosophyProgress } = useScroll({
    target: philosophyRef,
    offset: ["start 85%", "center 48%"],
  });
  const philosophyOpacity = useTransform(philosophyProgress, [0, 1], [0.35, 1]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 62%"],
  });

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-hairline bg-canvas"
    >
      {/* Part 1: Dual-Perspective Obsidian Statement Band */}
      <div
        ref={philosophyRef}
        data-forest-surface="true"
        className="bg-forest py-20 text-canvas sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4D6D2]">
            <span className="font-semibold">04</span>
            <span>—</span>
            <span>{approach.philosophyEyebrow}</span>
          </div>

          <motion.div
            style={prefersReducedMotion ? undefined : { opacity: philosophyOpacity }}
            className="grid gap-8 border-t border-canvas/20 pt-8 will-change-[opacity] lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <blockquote className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-normal leading-[1.14] text-canvas lg:col-span-8">
              &ldquo;{approach.philosophyLead}&rdquo;
            </blockquote>

            <p className="border-s border-[#D4D6D2]/40 ps-5 text-base leading-relaxed text-[#D4D6D2] lg:col-span-4 lg:text-lg">
              {approach.philosophyFollow}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Part 2: 5-Stage Analytical Process with Continuous Scroll Spine */}
      <div className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
                <span className="font-semibold text-forest">04</span>
                <span>—</span>
                <span>{approach.eyebrow}</span>
              </div>

              <MaskedSplitHeadline
                as="h2"
                id="approach-heading"
                lines={[approach.title]}
                className="font-display text-[clamp(2.05rem,4vw,3.5rem)] font-normal leading-[1.07] text-ink"
              />
            </div>

            <ScrollReveal delay={0.08} className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-sage">
                {approach.intro}
              </p>
            </ScrollReveal>
          </div>

          {/* 5 Stages Vertical Track */}
          <div ref={timelineRef} className="relative ps-7 sm:ps-10">
            {/* Static subtle track line */}
            <span
              aria-hidden="true"
              className="absolute bottom-2 start-2 top-2 w-px bg-hairline sm:start-3"
            />
            {/* Scroll-scrubbed obsidian progress line */}
            <motion.span
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { scaleY: timelineProgress }
              }
              className="absolute bottom-2 start-2 top-2 w-[2px] origin-top bg-forest will-change-transform sm:start-3"
            />

            <div className="divide-y divide-hairline border-y border-hairline bg-pure">
              {approach.stages.map((stage, idx) => (
                <ScrollReveal
                  key={stage.number}
                  delay={Math.min(idx * 0.05, 0.2)}
                  yOffset={18}
                  className="relative grid gap-3 p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:p-8"
                >
                  {/* Node Square */}
                  <span
                    aria-hidden="true"
                    className="absolute -start-[25px] top-8 h-2.5 w-2.5 border border-forest bg-pure sm:-start-[33px]"
                  />

                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-leaf">
                      {stage.number}
                    </span>
                    <h3 className="font-display text-2xl tracking-tight text-ink sm:text-[1.75rem]">
                      {stage.name}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-sage sm:col-span-7 sm:text-base">
                    {stage.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Part 3: Commercial Model Ledger */}
          <ScrollReveal delay={0.1} className="mt-14 sm:mt-20">
            <div className="border border-hairline bg-pure p-6 sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                    {approach.commercialModel.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-[1.12] text-ink sm:text-4xl">
                    {approach.commercialModel.title}
                  </h3>
                  <ScrollHairline className="my-5" />
                  <p className="text-base leading-relaxed text-slate-sage">
                    {approach.commercialModel.description}
                  </p>
                </div>

                <div className="flex flex-col justify-center bg-canvas p-6 sm:p-8 lg:col-span-6">
                  <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                    {approach.commercialModel.pillarsLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {approach.commercialModel.pillars.map((pillar, i) => (
                      <div
                        key={pillar}
                        className="border border-hairline bg-pure p-3.5"
                      >
                        <span className="block font-mono text-[10px] text-leaf">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block text-xs font-medium text-ink sm:text-sm">
                          {pillar}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
