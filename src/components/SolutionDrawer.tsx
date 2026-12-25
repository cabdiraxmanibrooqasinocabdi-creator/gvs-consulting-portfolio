"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { SolutionCategory } from "@/types/gvs";

interface SolutionDrawerProps {
  category: SolutionCategory | null;
  totalCount: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function SolutionDrawer({
  category,
  totalCount,
  onClose,
  onNext,
  onPrevious,
}: SolutionDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { ui } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: category !== null,
    containerRef: panelRef,
    onClose,
    initialFocusRef: closeButtonRef,
    onPrevious: totalCount > 1 ? onPrevious : undefined,
    onNext: totalCount > 1 ? onNext : undefined,
  });

  useEffect(() => {
    if (category && scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
  }, [category?.id, category]);

  const handleDiscussClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClose();
    window.requestAnimationFrame(() => {
      scrollTo("#contact", { offset: -64 });
    });
  };

  return (
    <AnimatePresence>
      {category && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="sr-only" aria-live="polite">
            {`${category.letter}. ${category.title}`}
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
            aria-labelledby="drawer-solution-title"
            aria-describedby="drawer-solution-summary"
            data-lenis-prevent
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="gvs-shadow-lg relative z-10 flex h-[100dvh] w-full max-w-3xl flex-col overflow-hidden border-s border-hairline bg-canvas text-ink"
          >
            {/* Header Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-pure px-6 py-4 sm:px-10">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-forest">
                  PRACTICE {category.letter}
                </span>
                <span className="text-slate-sage">{category.code}</span>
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
              className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10"
            >
              <h2
                id="drawer-solution-title"
                className="font-display text-3xl leading-[1.12] text-ink sm:text-4xl"
              >
                {category.title}
              </h2>

              <p
                id="drawer-solution-summary"
                className="mt-4 text-base leading-relaxed text-slate-sage sm:text-lg"
              >
                {category.summary}
              </p>

              {/* Capabilities List */}
              <div className="mt-7 border border-hairline bg-pure p-5 sm:p-6">
                <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-forest">
                  CORE SERVICE CAPABILITIES
                </p>
                <ul className="grid gap-2.5 text-sm text-ink sm:grid-cols-2">
                  {category.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-forest"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Analytical Method */}
              <div className="mt-8 space-y-6">
                <div className="border-t border-hairline pt-6">
                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.challengesHeading}
                  </p>
                  <p className="text-base leading-relaxed text-ink">
                    {category.challengesAddressed}
                  </p>
                </div>

                <div className="border-t border-hairline pt-6">
                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.methodologyHeading}
                  </p>
                  <p className="text-base leading-relaxed text-ink">
                    {category.analyticalMethod}
                  </p>
                </div>

                <div className="border-t border-hairline pt-6">
                  <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                    {ui.drawer.deliverablesHeading}
                  </p>
                  <ul className="space-y-2.5 text-sm text-ink sm:text-base">
                    {category.typicalDeliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 font-mono text-forest">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {category.regulatoryNote && (
                  <div className="border border-hairline bg-mist p-4 font-mono text-[11px] leading-relaxed text-slate-sage">
                    {category.regulatoryNote}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Controls */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-hairline bg-pure px-6 py-4 sm:px-10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrevious}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-hairline px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.drawer.previousItem}</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-hairline px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  <span>{ui.drawer.nextItem}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <a
                href="#contact"
                onClick={handleDiscussClick}
                className="inline-flex min-h-[42px] items-center gap-2 bg-forest px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald"
              >
                <span>{ui.drawer.discussFocus}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
