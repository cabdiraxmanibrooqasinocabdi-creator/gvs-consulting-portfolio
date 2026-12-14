"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EngagementPlate } from "@/components/EngagementPlate";
import { MagneticButton } from "@/components/MagneticButton";
import { TextRoll } from "@/components/TextRoll";
import { useMediaCapability } from "@/hooks/useMediaCapability";
import type { Engagement } from "@/types/gvs";

interface EngagementCardProps {
  engagement: Engagement;
  index: number;
  totalCount: number;
  onSelect: (engagementId: string) => void;
}

export function EngagementCard({
  engagement,
  index,
  totalCount,
  onSelect,
}: EngagementCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isTallTabletPlus } = useMediaCapability();
  const trackRef = useRef<HTMLDivElement>(null);

  const isReversed = index % 2 === 1;
  const isLast = index === totalCount - 1;
  const enableStickyStack = Boolean(
    isTallTabletPlus && !prefersReducedMotion && !isLast
  );
  const isIllustrative =
    engagement.publicationMode === "illustrative_scenario";
  const plateIndex = String(index + 1).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const dimOpacity = useTransform(scrollYProgress, [0.15, 0.95], [0, 0.45]);

  return (
    <div
      id={`engagement-${engagement.id}`}
      ref={trackRef}
      className={
        enableStickyStack
          ? "relative min-h-[108svh] scroll-mt-20"
          : "relative scroll-mt-20"
      }
    >
      <motion.article
        style={enableStickyStack ? { scale } : undefined}
        className={`relative border-t border-hairline bg-obsidian ${
          enableStickyStack
            ? "sticky top-[72px] flex min-h-[calc(100svh-72px)] items-center py-8 will-change-transform"
            : "py-12 lg:py-16"
        }`}
      >
        {/* Subtle depth veil as next card climbs over the current sticky card */}
        {enableStickyStack && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#0A0A0A]"
          />
        )}

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Visual Plate (60/40 alternating spread on desktop) */}
          <div
            className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
          >
            <button
              type="button"
              onClick={() => onSelect(engagement.id)}
              aria-label={`Inspect ${engagement.caseNumber}: ${engagement.headline}`}
              className="group/plate block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian"
            >
              <EngagementPlate engagement={engagement} />
            </button>
          </div>

          {/* Editorial Metadata & Summary */}
          <div
            className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-gold">{engagement.caseNumber}</span>
                <span className="text-stone" aria-hidden="true">
                  ·
                </span>
                <span className="border border-hairline bg-elevated px-2.5 py-0.5 text-[10px] text-stone">
                  {isIllustrative
                    ? "ILLUSTRATIVE SCENARIO"
                    : "VERIFIED ENGAGEMENT"}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="font-mono text-xs tracking-[0.2em] text-gold/55"
              >
                {plateIndex}
              </span>
            </div>

            <h3 className="font-serif text-3xl font-normal leading-[1.12] text-ivory sm:text-[2.25rem] xl:text-[2.5rem]">
              {engagement.headline}
            </h3>

            <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-hairline py-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  Sector
                </dt>
                <dd className="mt-1 text-sm text-ivory">{engagement.sector}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  Mandate Focus
                </dt>
                <dd className="mt-1 text-sm text-ivory">{engagement.category}</dd>
              </div>
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">
              {engagement.summary}
            </p>

            {engagement.publicationMode === "verified_engagement" &&
              engagement.metrics.some((m) => m.verified) && (
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-hairline pt-4">
                  {engagement.metrics
                    .filter((m) => m.verified)
                    .map((metric) => (
                      <div key={metric.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                          {metric.label}
                        </dt>
                        <dd className="mt-1 font-serif text-2xl text-gold">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                </dl>
              )}

            <div className="mt-7">
              <MagneticButton>
                <button
                  type="button"
                  data-reticle-box
                  onClick={() => onSelect(engagement.id)}
                  className="group/cta inline-flex min-h-[46px] items-center gap-3 border border-hairline bg-elevated/60 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-obsidian"
                >
                  <TextRoll text="Inspect Mandate Brief" />
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
