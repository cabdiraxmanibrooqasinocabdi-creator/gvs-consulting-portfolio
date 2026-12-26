"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { DualPerspectiveLens } from "@/components/DualPerspectiveLens";
import { ItalicSweepScrollText } from "@/components/ItalicSweepScrollText";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ApproachSectionContent } from "@/types/gvs";

const GlslTopographyField3D = dynamic(
  () =>
    import("@/components/GlslTopographyField3D").then(
      (mod) => mod.GlslTopographyField3D
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-[290px] w-full items-center justify-center bg-forest font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D6D2] lg:h-[430px]"
      >
        LOADING GLSL RELIEF FIELD
      </div>
    ),
  }
);

interface ApproachSectionProps {
  approach: ApproachSectionContent;
}

/**
 * Chapter 04 — Our Approach (v13 Flagship):
 * 1. Full-bleed Obsidian Dual-Perspective Philosophy band with ItalicSweepScrollText.
 * 2. True Sticky Split Scroll Stage pairing the custom GLSL 3D Silk-Stone
 *    Topographic Relief Field (scroll-morphing from 01 UNDERSTAND to 05 EVALUATE)
 *    with the measured 5-stage analytical timeline spine.
 * 3. Unboxed Value-Oriented Commercial Model architectural ledger.
 */
export function ApproachSection({ approach }: ApproachSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [spineGeometry, setSpineGeometry] = useState<{
    top: number;
    height: number;
    offsets: number[];
  } | null>(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 74%", "end 60%"],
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
    const clamped = Math.min(1, Math.max(0, latest));
    setStageProgress(clamped);
    if (!spineGeometry || spineGeometry.offsets.length === 0) return;
    let nextActive = 0;
    for (let i = 0; i < spineGeometry.offsets.length; i++) {
      if (clamped >= spineGeometry.offsets[i]! - 0.04) {
        nextActive = i;
      }
    }
    setActiveStageIdx((prev) => (prev === nextActive ? prev : nextActive));
  });

  const handleStageSelect = (stageNumber: string, index: number) => {
    setActiveStageIdx(index);
    setStageProgress(
      approach.stages.length > 1 ? index / (approach.stages.length - 1) : 0
    );
    scrollTo(`#approach-stage-${stageNumber}`, { offset: -120 });
  };

  const currentStage = approach.stages[activeStageIdx] ?? approach.stages[0]!;
  const trackStyle = spineGeometry
    ? { top: `${spineGeometry.top}px`, height: `${spineGeometry.height}px` }
    : undefined;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-hairline bg-canvas"
    >
      {/* Part 1: Full-Bleed Obsidian Dual-Perspective Philosophy Band */}
      <div
        data-forest-surface="true"
        data-fullbleed-dark="true"
        className="bg-forest py-20 text-canvas sm:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-editorial px-5 sm:px-10 lg:px-12 xl:px-14">
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4D6D2]">
            <span className="font-semibold text-canvas">04</span>
            <span>—</span>
            <span>{approach.philosophyEyebrow}</span>
          </div>

          <div className="grid gap-10 border-t border-canvas/20 pt-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <ItalicSweepScrollText
              as="blockquote"
              quotes
              text={approach.philosophyLead}
              emphasisPhrases={[
                "the customer perspective",
                "the leadership perspective",
              ]}
              className="font-display text-[clamp(2rem,4.1vw,3.65rem)] font-normal leading-[1.12] text-canvas lg:col-span-8"
            />

            <p className="border-s border-[#D4D6D2]/35 ps-6 text-base leading-relaxed text-[#D4D6D2] lg:col-span-4 lg:text-lg">
              {approach.philosophyFollow}
            </p>
          </div>

          <DualPerspectiveLens />
        </div>
      </div>

      {/* Part 2: Sticky Scroll-Choreographed GLSL 3D Relief Stage + 5-Stage Spine */}
      <div className="py-16 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-editorial px-5 sm:px-10 lg:px-12 xl:px-14">
          <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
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
                className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
              />
            </div>

            <ScrollReveal delay={0.08} className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-sage sm:text-[17px]">
                {approach.intro}
              </p>
            </ScrollReveal>
          </div>

          {/* 12-Column Sticky GLSL Relief + 5-Stage Process Spine */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left Sticky Custom GLSL 3D Topographic Field */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <GlslTopographyField3D
                stageProgress={stageProgress}
                activeStageNumber={currentStage.number}
                activeStageName={currentStage.name}
                className="gvs-shadow-lg"
              />
            </div>

            {/* Right Measured 5-Stage Analytical Spine (Unboxed Hairline Architecture) */}
            <div ref={timelineRef} className="relative ps-7 sm:ps-10 lg:col-span-7">
              <span
                aria-hidden="true"
                style={trackStyle}
                className={`absolute start-2 w-px bg-hairline sm:start-3 ${
                  trackStyle ? "" : "bottom-2 top-2"
                }`}
              />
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

              <div className="divide-y divide-hairline border-y border-hairline">
                {approach.stages.map((stage, idx) => {
                  const isReached = idx <= activeStageIdx;
                  const isCurrent = idx === activeStageIdx;
                  return (
                    <div
                      key={stage.number}
                      id={`approach-stage-${stage.number}`}
                      className={`relative scroll-mt-28 py-7 transition-colors duration-300 sm:py-9 ${
                        isCurrent ? "ps-4 sm:ps-6" : "ps-0"
                      }`}
                    >
                      <span
                        ref={(node) => {
                          nodeRefs.current[idx] = node;
                        }}
                        aria-hidden="true"
                        className={`absolute -start-[25px] top-9 h-2.5 w-2.5 border border-forest transition-all duration-300 sm:-start-[33px] ${
                          isReached
                            ? isCurrent
                              ? "scale-125 bg-forest"
                              : "bg-forest"
                            : "bg-canvas"
                        }`}
                      />

                      <button
                        type="button"
                        aria-current={isCurrent ? "step" : undefined}
                        onClick={() => handleStageSelect(stage.number, idx)}
                        className="group flex min-h-[44px] w-full items-baseline gap-4 py-1 text-start transition-colors hover:text-forest"
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                            isCurrent ? "text-forest" : "text-leaf"
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span
                          className={`font-display text-3xl tracking-tight transition-colors sm:text-[2.1rem] ${
                            isCurrent
                              ? "text-ink"
                              : "text-ink/75 group-hover:text-forest"
                          }`}
                        >
                          {stage.name}
                        </span>
                      </button>

                      <p className="mt-3 max-w-xl ps-9 text-sm leading-relaxed text-slate-sage sm:text-base">
                        {stage.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Part 3: Unboxed Commercial Model Editorial Ledger */}
          <ScrollReveal delay={0.08} className="mt-20 border-t-2 border-forest pt-12 sm:mt-28 sm:pt-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  {approach.commercialModel.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-3xl leading-[1.1] text-ink sm:text-4xl">
                  {approach.commercialModel.title}
                </h3>
                <ScrollHairline className="my-6" />
                <p className="text-base leading-relaxed text-slate-sage">
                  {approach.commercialModel.description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">
                  {approach.commercialModel.pillarsLabel}
                </p>
                <div className="grid grid-cols-2 divide-y divide-hairline border-y border-hairline sm:grid-cols-3">
                  {approach.commercialModel.pillars.map((pillar, i) => (
                    <div
                      key={pillar}
                      className="py-5 pe-4 sm:px-5 sm:py-6"
                    >
                      <span className="block font-mono text-[10px] text-leaf tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-2 block font-display text-xl text-ink sm:text-2xl">
                        {pillar}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
