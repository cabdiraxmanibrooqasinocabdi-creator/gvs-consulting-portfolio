"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { EngagementPlate } from "@/components/EngagementPlate";
import { useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { Engagement } from "@/types/gvs";

interface EngagementDrawerProps {
  engagement: Engagement | null;
  totalCount: number;
  hasHotelVideo?: boolean;
  hasTransportVideo?: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function EngagementDrawer({
  engagement,
  totalCount,
  hasHotelVideo = false,
  hasTransportVideo = false,
  onClose,
  onNext,
  onPrevious,
}: EngagementDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { ui } = useLanguage();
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
      scrollTo("#contact", { offset: -64 });
    });
  };

  return (
    <AnimatePresence>
      {engagement && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="sr-only" aria-live="polite">
            {`${engagement.caseNumber}: ${engagement.headline}`}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-ink/45 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-engagement-title"
            aria-describedby="drawer-engagement-summary"
            data-lenis-prevent
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-[100dvh] w-full max-w-4xl flex-col overflow-hidden border-s border-hairline bg-canvas text-ink"
          >
            {/* Header Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-pure px-6 py-4 sm:px-10">
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-forest">
                  {engagement.sector}
                </span>
                <span className="text-slate-sage">{engagement.caseNumber}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={ui.drawer.closeButton}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-hairline bg-canvas px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <span>{ui.drawer.closeButton}</span>
                <X className="h-4 w-4 text-forest" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={scrollAreaRef}
              className="flex-1 overflow-y-auto px-5 py-7 sm:px-10 sm:py-10"
            >
              <div
                className={`mb-8 w-full border border-hairline bg-mist ${
                  engagement.plateType === "software-systems"
                    ? ""
                    : "aspect-[16/9] overflow-hidden"
                }`}
              >
                <EngagementPlate
                  plateType={engagement.plateType}
                  coverImage={engagement.coverImage}
                  label={engagement.sector}
                  hasHotelVideo={hasHotelVideo}
                  hasTransportVideo={hasTransportVideo}
                />
              </div>

              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-leaf">
                {engagement.category} · {engagement.engagementType}
              </p>

              <h2
                id="drawer-engagement-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-ink"
              >
                {engagement.headline}
              </h2>

              <p
                id="drawer-engagement-summary"
                className="mt-4 text-base leading-relaxed text-slate-sage"
              >
                {engagement.summary}
              </p>

              <div className="mt-8 grid border-t border-hairline md:grid-cols-2 md:divide-x md:divide-hairline">
                <div className="border-b border-hairline py-6 md:pe-6">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.theBottleneck}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-sage">
                    {engagement.bottleneck}
                  </p>
                </div>

                <div className="border-b border-hairline py-6 md:ps-6">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.approach}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-sage">
                    {engagement.traditionalModernApproach}
                  </p>
                </div>
              </div>

              <div className="grid border-b border-hairline md:grid-cols-2">
                <div className="border-b border-hairline py-6 md:border-b-0 md:border-e md:pe-6">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.deliverables}
                  </p>
                  <ul className="space-y-2.5">
                    {engagement.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between bg-forest p-6 sm:p-8 text-canvas">
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B4E0C9]">
                      {ui.drawer.outcome}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-canvas/90">
                      {engagement.outcome}
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#contact"
                      onClick={handleDiscussClick}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-canvas px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-mint"
                    >
                      <TextRoll text={ui.drawer.discussSimilar} />
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            {totalCount > 1 && (
              <div className="flex shrink-0 items-center justify-between border-t border-hairline bg-pure px-6 py-4 sm:px-10">
                <button
                  type="button"
                  onClick={onPrevious}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-hairline px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.drawer.previousCase}</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-mist px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-canvas"
                >
                  <span>{ui.drawer.nextCase}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
