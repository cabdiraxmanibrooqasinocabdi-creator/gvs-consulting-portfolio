"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { EngagementPlate } from "@/components/EngagementPlate";
import { MagneticButton } from "@/components/MagneticButton";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { Engagement } from "@/types/gvs";

interface EngagementDrawerProps {
  engagement: Engagement | null;
  totalCount: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const SHUTTER_SLATS = [0, 1, 2, 3, 4] as const;

/**
 * Full-canvas editorial case-study modal with 5-slat shutter reveal,
 * ArrowLeft/ArrowRight keyboard navigation, 100dvh mobile support, and strict focus trapping.
 */
export function EngagementDrawer({
  engagement,
  totalCount,
  onClose,
  onNext,
  onPrevious,
}: EngagementDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: engagement !== null,
    containerRef: panelRef,
    onClose,
    initialFocusRef: closeButtonRef,
    onPrevious: totalCount > 1 ? onPrevious : undefined,
    onNext: totalCount > 1 ? onNext : undefined,
  });

  useEffect(() => {
    if (engagement && scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
  }, [engagement?.id, engagement]);

  const handleDiscussClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClose();
    window.requestAnimationFrame(() => {
      scrollTo("#contact", { offset: -72 });
    });
  };

  return (
    <AnimatePresence>
      {engagement && (
        <div className="fixed inset-0 z-[60] flex items-stretch justify-center">
          {/* Polite live status update when cycling engagements */}
          <div className="sr-only" aria-live="polite">
            {`${engagement.caseNumber}: ${engagement.headline}`}
          </div>

          {/* 5-Slat Architectural Shutter Sweep */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-30 grid grid-cols-5"
            >
              {SHUTTER_SLATS.map((idx) => (
                <motion.div
                  key={`shutter-${idx}`}
                  className="h-full bg-[#121214] border-r border-gold/15 last:border-r-0"
                  initial={{ y: "0%" }}
                  animate={{
                    y: "-105%",
                    transition: {
                      duration: 0.52,
                      delay: idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  exit={{
                    y: "0%",
                    transition: {
                      duration: 0.25,
                      delay: idx * 0.02,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                />
              ))}
            </div>
          )}

          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/[0.94] backdrop-blur-md"
          />

          {/* Full-Canvas Editorial Case Study Dialog */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="engagement-drawer-title"
            aria-describedby="engagement-drawer-description"
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] w-full flex-col bg-obsidian/[0.98] sm:m-3 sm:h-[calc(100dvh-1.5rem)] sm:border sm:border-hairline lg:m-4 lg:h-[calc(100dvh-2rem)]"
          >
            {/* Floating Editorial Top Bar with Centered CLOSE [ESC] Pill */}
            <div className="grid shrink-0 grid-cols-3 items-center border-b border-hairline bg-obsidian/95 px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
                <span className="text-gold">{engagement.caseNumber}</span>
                <span className="hidden text-stone md:inline">
                  · {engagement.sector}
                </span>
              </div>

              <div className="flex justify-center">
                <MagneticButton>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close engagement case study"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2.5 border border-gold bg-ivory px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold"
                  >
                    <span>Close</span>
                    <span className="border border-obsidian/30 px-1.5 py-0.5 text-[9px]">
                      ESC
                    </span>
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </MagneticButton>
              </div>

              <div className="text-right font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                <span className="hidden sm:inline">{engagement.category}</span>
              </div>
            </div>

            {/* Scrollable Full-Canvas Body */}
            <div
              ref={scrollAreaRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-8 sm:px-10 sm:py-12"
            >
              <div className="mx-auto max-w-5xl">
                {engagement.publicationMode === "illustrative_scenario" && (
                  <div className="mb-8 border border-hairline bg-elevated px-5 py-3.5 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-stone">
                    <span className="text-gold">ILLUSTRATIVE SCENARIO — </span>
                    This framework demonstrates how GVS Consulting structures
                    this mandate type. No confidential client identities or
                    fabricated metrics are presented.
                  </div>
                )}

                {/* Wide Hero Visual Plate */}
                <EngagementPlate
                  engagement={engagement}
                  showCaption={false}
                  interactiveCursor={false}
                />

                {/* 2-Column Executive Summary & Metadata Table */}
                <div className="mt-10 grid grid-cols-1 gap-10 border-b border-hairline pb-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                      {engagement.caseNumber} · MANDATE BRIEF
                    </p>
                    <h2
                      id="engagement-drawer-title"
                      className="font-serif text-3xl font-normal leading-[1.1] text-ivory sm:text-4xl lg:text-5xl"
                    >
                      {engagement.headline}
                    </h2>
                    <p
                      id="engagement-drawer-description"
                      className="mt-5 text-base leading-relaxed text-ivory/85 sm:text-lg"
                    >
                      {engagement.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <dl className="divide-y divide-hairline border border-hairline bg-elevated">
                      <div className="p-4 sm:p-5">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                          Sector
                        </dt>
                        <dd className="mt-1 text-sm text-ivory">
                          {engagement.sector}
                        </dd>
                      </div>
                      <div className="p-4 sm:p-5">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                          Engagement Type
                        </dt>
                        <dd className="mt-1 text-sm text-ivory">
                          {engagement.engagementType}
                        </dd>
                      </div>
                      <div className="p-4 sm:p-5">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                          Publication Status
                        </dt>
                        <dd className="mt-1 text-sm text-gold">
                          {engagement.confidentialityStatus}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Structured Narrative Breakdown */}
                <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
                  <section className="border border-hairline bg-elevated/60 p-6 sm:p-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                      01 · The Bottleneck
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/90 sm:text-base">
                      {engagement.bottleneck}
                    </p>
                  </section>

                  <section className="border border-hairline bg-elevated/60 p-6 sm:p-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                      02 · Traditional × Modern Approach
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/90 sm:text-base">
                      {engagement.traditionalModernApproach}
                    </p>
                  </section>

                  <section className="border border-hairline bg-elevated/60 p-6 sm:p-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                      03 · Key Deliverables
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {engagement.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ivory/90 sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="border border-hairline bg-elevated/60 p-6 sm:p-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                      04 · The Outcome
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/90 sm:text-base">
                      {engagement.outcome}
                    </p>

                    <div className="mt-6 border-t border-hairline pt-5">
                      <a
                        href="#contact"
                        onClick={handleDiscussClick}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-gold bg-gold px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-gold-highlight"
                      >
                        <span>Discuss This Constraint</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </section>
                </div>

                {engagement.publicationMode === "verified_engagement" &&
                  engagement.metrics.some((m) => m.verified) && (
                    <section className="mt-10 border-t border-hairline pt-8">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                        05 · Verified Metrics
                      </h3>
                      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {engagement.metrics
                          .filter((m) => m.verified)
                          .map((metric) => (
                            <div
                              key={metric.label}
                              className="border border-hairline bg-elevated p-5"
                            >
                              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                                {metric.label}
                              </dt>
                              <dd className="mt-1 font-serif text-3xl text-gold">
                                {metric.value}
                              </dd>
                            </div>
                          ))}
                      </dl>
                    </section>
                  )}
              </div>
            </div>

            {/* Bottom Navigation Controls */}
            {totalCount > 1 && (
              <div className="flex shrink-0 items-center justify-between border-t border-hairline bg-obsidian/95 px-5 py-3.5 sm:px-8">
                <button
                  type="button"
                  onClick={onPrevious}
                  className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-stone transition-colors hover:text-gold"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <TextRoll text="Previous Engagement" />
                </button>

                <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-stone sm:inline">
                  USE ← / → KEYS TO STEP
                </span>

                <button
                  type="button"
                  onClick={onNext}
                  className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:text-gold"
                >
                  <TextRoll text="Next Engagement" />
                  <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
