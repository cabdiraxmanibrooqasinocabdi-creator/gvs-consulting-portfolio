"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { CornerJoints } from "@/components/ArchitecturalFrame";
import {
  FlashlightCard,
  FlashlightGroup,
} from "@/components/FlashlightGroup";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollScrubbedPassage } from "@/components/ScrollScrubbedPassage";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TopographyReliefCanvas } from "@/components/TopographyReliefCanvas";
import type { ApproachSectionContent } from "@/types/gvs";

interface ApproachSectionProps {
  approach: ApproachSectionContent;
}

/**
 * Chapter 04 — Our Approach:
 * 1. Obsidian Dual-Perspective Philosophy band with scroll-scrubbed word illumination
 *    and interactive monochrome elevation-contour relief canvas (0 FPS idle).
 * 2. Measured interactive 5-stage analytical timeline (01 UNDERSTAND through
 *    05 EVALUATE & DEVELOP) pinned precisely from first to last node center.
 * 3. Value-Oriented Commercial Model structured folio with flashlight pillars.
 */
export function ApproachSection({ approach }: ApproachSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [spineGeometry, setSpineGeometry] = useState<{
    top: number;
    height: number;
    offsets: number[];
  } | null>(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 76%", "end 62%"],
  });

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const centers: number[] = [];
      for (let i = 0; i < approach.stages.length; i++) {
        const node = nodeRefs.current[i];
        if (!node) continue;
        const nRect = node.getBoundingClientRect();
        centers.push(nRect.top - containerRect.top + nRect.height * 0.5);
      }

      if (centers.length < 2) {
        setSpineGeometry(null);
        return;
      }

      const first = centers[0]!;
      const last = centers[centers.length - 1]!;
      const height = Math.max(1, last - first);
      const offsets = centers.map((c) => (c - first) / height);

      setSpineGeometry({ top: first, height, offsets });
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(container);
    }

    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [approach.stages.length]);

  useMotionValueEvent(timelineProgress, "change", (latest) => {
    if (!spineGeometry || spineGeometry.offsets.length === 0) return;
    let nextActive = 0;
    for (let i = 0; i < spineGeometry.offsets.length; i++) {
      if (latest >= spineGeometry.offsets[i]! - 0.04) {
        nextActive = i;
      }
    }
    setActiveStageIdx((prev) => (prev === nextActive ? prev : nextActive));
  });

  const handleStageSelect = (stageNumber: string, index: number) => {
    setActiveStageIdx(index);
    scrollTo(`#approach-stage-${stageNumber}`, { offset: -120 });
  };

  const trackStyle = spineGeometry
    ? { top: `${spineGeometry.top}px`, height: `${spineGeometry.height}px` }
    : undefined;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-hairline bg-canvas"
    >
      {/* Part 1: Dual-Perspective Obsidian Statement Band */}
      <div
        data-forest-surface="true"
        className="bg-forest py-20 text-canvas sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4D6D2]">
            <span className="font-semibold">04</span>
            <span>—</span>
            <span>{approach.philosophyEyebrow}</span>
          </div>

          <div className="grid gap-8 border-t border-canvas/20 pt-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <ScrollScrubbedPassage
              as="blockquote"
              quotes
              text={approach.philosophyLead}
              className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-normal leading-[1.14] text-canvas lg:col-span-8"
            />

            <p className="border-s border-[#D4D6D2]/40 ps-5 text-base leading-relaxed text-[#D4D6D2] lg:col-span-4 lg:text-lg">
              {approach.philosophyFollow}
            </p>
          </div>

          <TopographyReliefCanvas />
        </div>
      </div>

      {/* Part 2: 5-Stage Analytical Process with Measured Node-Center Scroll Spine */}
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
            {/* Static subtle track line aligned from first to last node center */}
            <span
              aria-hidden="true"
              style={trackStyle}
              className={`absolute start-2 w-px bg-hairline sm:start-3 ${
                trackStyle ? "" : "bottom-2 top-2"
              }`}
            />
            {/* Scroll-scrubbed obsidian progress line */}
            <motion.span
              aria-hidden="true"
              style={{
                ...(trackStyle ?? {}),
                ...(prefersReducedMotion ? {} : { scaleY: timelineProgress }),
              }}
              className={`absolute start-2 w-[2px] origin-top bg-forest will-change-transform sm:start-3 ${
                trackStyle ? "" : "bottom-2 top-2"
              }`}
            />

            <div className="gvs-shadow-sm divide-y divide-hairline border-y border-hairline bg-pure">
              {approach.stages.map((stage, idx) => {
                const isReached = idx <= activeStageIdx;
                const isCurrent = idx === activeStageIdx;
                return (
                  <ScrollReveal
                    key={stage.number}
                    delay={Math.min(idx * 0.05, 0.2)}
                    yOffset={18}
                    className={`relative transition-colors duration-300 ${
                      isCurrent ? "bg-canvas/70" : "bg-pure"
                    }`}
                  >
                    <div
                      id={`approach-stage-${stage.number}`}
                      className={`grid scroll-mt-28 gap-3 p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:p-8 ${
                        isCurrent ? "border-s-2 border-forest" : ""
                      }`}
                    >
                      {/* Measured Node Square */}
                      <span
                        ref={(node) => {
                          nodeRefs.current[idx] = node;
                        }}
                        aria-hidden="true"
                        className={`absolute -start-[25px] top-8 h-2.5 w-2.5 border border-forest transition-all duration-300 sm:-start-[33px] ${
                          isReached
                            ? isCurrent
                              ? "scale-125 bg-forest"
                              : "bg-forest"
                            : "bg-pure"
                        }`}
                      />

                      <div className="sm:col-span-5">
                        <button
                          type="button"
                          aria-current={isCurrent ? "step" : undefined}
                          onClick={() => handleStageSelect(stage.number, idx)}
                          className="group flex w-full items-baseline gap-4 text-start transition-colors hover:text-forest"
                        >
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                              isCurrent ? "text-forest" : "text-leaf"
                            }`}
                          >
                            {stage.number}
                          </span>
                          <span className="font-display text-2xl tracking-tight text-ink transition-colors group-hover:text-forest sm:text-[1.75rem]">
                            {stage.name}
                          </span>
                        </button>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-sage sm:col-span-7 sm:text-base">
                        {stage.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Part 3: Commercial Model Ledger */}
          <ScrollReveal delay={0.1} className="mt-14 sm:mt-20">
            <div className="gvs-shadow-md relative border border-hairline bg-pure p-6 sm:p-10 lg:p-12">
              <CornerJoints />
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
                  <FlashlightGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {approach.commercialModel.pillars.map((pillar, i) => (
                      <FlashlightCard
                        key={pillar}
                        className="gvs-shadow-sm border border-hairline bg-pure p-3.5"
                      >
                        <span className="block font-mono text-[10px] text-leaf">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block text-xs font-medium text-ink sm:text-sm">
                          {pillar}
                        </span>
                      </FlashlightCard>
                    ))}
                  </FlashlightGroup>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
