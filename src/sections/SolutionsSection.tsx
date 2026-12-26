"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DiagonalCornerGuides } from "@/components/ArchitecturalFrame";
import { useLanguage } from "@/components/LanguageProvider";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SolutionDrawer } from "@/components/SolutionDrawer";
import type { SolutionCategory, SolutionsSectionContent } from "@/types/gvs";

interface SolutionsSectionProps {
  solutions: SolutionsSectionContent;
}

const PRACTICE_PLATES: Record<
  string,
  { src: string; alt: string; figure: string }
> = {
  A: {
    src: "/images/practice-expansion.jpg",
    alt: "Monumental pale Roman travertine architectural colonnade opening toward a misty European skyline",
    figure: "PLATE A · EXPANSION PERSPECTIVE",
  },
  B: {
    src: "/images/practice-systems.jpg",
    alt: "Precision blackened-steel skylight grid and cantilevered glass mezzanine bridge over honed limestone",
    figure: "PLATE B · SYSTEMS ARCHITECTURE",
  },
  C: {
    src: "/images/practice-diagnostic.jpg",
    alt: "Diagonal shaft of crisp morning daylight bisecting honed limestone and matte obsidian architectural planes",
    figure: "PLATE C · DIAGNOSTIC CLARITY",
  },
  D: {
    src: "/images/practice-stewardship.jpg",
    alt: "Quiet private travertine and pale oak architectural study overlooking misty European rooftops",
    figure: "PLATE D · PRIVATE STEWARDSHIP",
  },
};

/**
 * Chapter 03 — Solutions (v13 Flagship — Unboxed Interactive Practice Ledger):
 * Inspired by 21st.dev Feature01 + FeatureUIRow. Replaces nested cards and primitive
 * 3D blocks with monumental 1px hairline Swiss-editorial rows paired with a sticky
 * crossfading 35mm architectural plate gallery and full-height SolutionDrawer.
 */
export function SolutionsSection({ solutions }: SolutionsSectionProps) {
  const { ui } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    solutions.categories[0]?.id ?? "expansion-strategy"
  );
  const [drawerId, setDrawerId] = useState<string | null>(null);

  const activeCategory =
    solutions.categories.find((c) => c.id === activeId) ??
    solutions.categories[0]!;
  const activePlate =
    PRACTICE_PLATES[activeCategory.letter] ?? PRACTICE_PLATES.A!;

  const drawerIndex = solutions.categories.findIndex((c) => c.id === drawerId);
  const drawerCategory: SolutionCategory | null =
    drawerIndex >= 0 ? solutions.categories[drawerIndex]! : null;

  const handleNext = () => {
    if (solutions.categories.length === 0 || drawerIndex < 0) return;
    const nextIdx = (drawerIndex + 1) % solutions.categories.length;
    setDrawerId(solutions.categories[nextIdx]!.id);
  };

  const handlePrevious = () => {
    if (solutions.categories.length === 0 || drawerIndex < 0) return;
    const prevIdx =
      (drawerIndex - 1 + solutions.categories.length) %
      solutions.categories.length;
    setDrawerId(solutions.categories[prevIdx]!.id);
  };

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              <span className="font-semibold text-forest">03</span>
              <span>—</span>
              <span>{solutions.eyebrow}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="solutions-heading"
              lines={[solutions.title]}
              className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.08} className="space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage sm:text-[17px]">
              {solutions.intro}
            </p>
            <p className="border-s border-hairline-strong ps-3.5 font-mono text-[11px] leading-relaxed text-slate-sage">
              {solutions.transparencyNote}
            </p>
          </ScrollReveal>
        </div>

        {/* Unboxed 12-Column Interactive Practice Ledger + Sticky Architectural Plate */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left 7 Columns: Monumental Hairline Practice Rows A-D */}
          <div className="divide-y divide-hairline border-y border-hairline-strong lg:col-span-7">
            {solutions.categories.map((category) => {
              const isActive = category.id === activeCategory.id;
              const plate = PRACTICE_PLATES[category.letter] ?? PRACTICE_PLATES.A!;

              return (
                <article
                  key={category.id}
                  onMouseEnter={() => setActiveId(category.id)}
                  className={`py-7 transition-colors duration-300 sm:py-9 ${
                    isActive ? "ps-4 border-s-2 border-forest sm:ps-6" : "ps-0"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(category.id)}
                    className="group flex w-full items-baseline justify-between gap-4 text-start"
                  >
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf tabular-nums">
                        {category.letter}. · {category.code}
                      </span>
                      <h3
                        className={`font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] transition-colors ${
                          isActive
                            ? "text-ink"
                            : "text-ink/70 group-hover:text-ink"
                        }`}
                      >
                        {category.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`shrink-0 font-mono text-xs transition-transform duration-300 ${
                        isActive ? "text-forest" : "text-leaf/60"
                      }`}
                    >
                      {isActive ? "—" : "+"}
                    </span>
                  </button>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base">
                    {category.summary}
                  </p>

                  {!isActive && (
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setDrawerId(category.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-sage transition-colors hover:text-forest"
                      >
                        <span>{ui.drawer.exploreScope}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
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
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        {/* Mobile/Tablet Inline Architectural Plate */}
                        <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden border border-hairline bg-mist lg:hidden">
                          <Image
                            src={plate.src}
                            alt={plate.alt}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>

                        <ul className="mt-6 grid gap-2.5 border-t border-hairline pt-5 text-sm text-ink sm:grid-cols-2 sm:gap-x-8">
                          {category.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 inline-block h-1 w-1 shrink-0 bg-forest"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>

                        {category.regulatoryNote && (
                          <p className="mt-5 border-s border-hairline-strong ps-3.5 font-mono text-[11px] leading-relaxed text-slate-sage">
                            {category.regulatoryNote}
                          </p>
                        )}

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setDrawerId(category.id)}
                            className="inline-flex min-h-[44px] items-center gap-2 border-b border-forest pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-leaf"
                          >
                            <span>{ui.drawer.exploreScope}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          {/* Right 5 Columns (Desktop): Sticky Crossfading 35mm Architectural Plate */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div
              data-cursor-label="OPEN BRIEF"
              onClick={() => setDrawerId(activeCategory.id)}
              className="gvs-shadow-lg relative cursor-pointer overflow-hidden border border-hairline bg-mist"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <DiagonalCornerGuides tone="light" className="opacity-35" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.035 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePlate.src}
                      alt={activePlate.alt}
                      fill
                      loading="eager"
                      sizes="42vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-hairline bg-pure px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-sage">
                <span className="font-semibold text-forest">
                  {activePlate.figure}
                </span>
                <span>{activeCategory.code}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-b border-hairline pb-3">
              <span className="font-display text-lg text-ink">
                {activeCategory.title}
              </span>
              <button
                type="button"
                onClick={() => setDrawerId(activeCategory.id)}
                className="inline-flex min-h-[38px] items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-leaf"
              >
                <span>OPEN BRIEF</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SolutionDrawer
        category={drawerCategory}
        totalCount={solutions.categories.length}
        onClose={() => setDrawerId(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </section>
  );
}
