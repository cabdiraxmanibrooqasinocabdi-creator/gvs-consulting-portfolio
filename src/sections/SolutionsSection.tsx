"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  FlashlightCard,
  FlashlightGroup,
} from "@/components/FlashlightGroup";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import {
  Practice3DProvider,
  Practice3DViewport,
  type PracticeVariant,
} from "@/components/Practice3DSculptures";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SolutionDrawer } from "@/components/SolutionDrawer";
import { useLanguage } from "@/components/LanguageProvider";
import type { SolutionCategory, SolutionsSectionContent } from "@/types/gvs";

interface SolutionsSectionProps {
  solutions: SolutionsSectionContent;
}

/**
 * Chapter 03 — Solutions (Our Core Services): Presents Categories A-D in an
 * institutional 2x2 grid with scroll-triggered reveals, exact capability lists,
 * transparent capability disclosure, and an interactive analytical-scope drawer.
 */
export function SolutionsSection({ solutions }: SolutionsSectionProps) {
  const { ui } = useLanguage();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = solutions.categories.findIndex(
    (item) => item.id === selectedId
  );
  const selectedCategory: SolutionCategory | null =
    selectedIndex >= 0 ? solutions.categories[selectedIndex]! : null;

  const handleNext = () => {
    if (solutions.categories.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % solutions.categories.length;
    setSelectedId(solutions.categories[nextIdx]!.id);
  };

  const handlePrevious = () => {
    if (solutions.categories.length === 0 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + solutions.categories.length) %
      solutions.categories.length;
    setSelectedId(solutions.categories[prevIdx]!.id);
  };

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="border-t border-hairline bg-mist/60 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:items-end">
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
              className="font-display text-[clamp(2.05rem,4.1vw,3.6rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.1} className="space-y-2.5 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage">
              {solutions.intro}
            </p>
            <p className="border-s border-hairline-strong ps-3 font-mono text-[11px] leading-relaxed text-slate-sage">
              {solutions.transparencyNote}
            </p>
          </ScrollReveal>
        </div>

        {/* Architectural 2x2 Grid of Core Service Categories A-D with Shared-Renderer 3D Instruments */}
        <Practice3DProvider>
          <FlashlightGroup className="grid gap-3 md:grid-cols-2 sm:gap-4">
            {solutions.categories.map((category, idx) => (
              <ScrollReveal
                key={category.id}
                delay={Math.min(idx * 0.06, 0.22)}
                className="h-full"
              >
                <FlashlightCard className="gvs-shadow-sm flex h-full flex-col justify-between border border-hairline bg-pure p-6 sm:p-8 lg:p-10">
                  <div>
                    <Practice3DViewport
                      variant={category.letter as PracticeVariant}
                      code={category.code}
                    />

                    <div className="flex items-center justify-between border-b border-hairline pb-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className="font-semibold text-forest">
                        {category.letter}. · {category.code}
                      </span>
                      <span className="text-slate-sage">CORE PRACTICE</span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl leading-[1.14] text-ink sm:text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
                      {category.summary}
                    </p>

                    <ul className="mt-6 grid gap-2 border-t border-hairline pt-5 text-sm text-ink sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2.5">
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

                    {category.regulatoryNote && (
                      <p className="mt-5 border border-hairline bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-slate-sage">
                        {category.regulatoryNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 border-t border-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedId(category.id)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-emerald"
                    >
                      <span>{ui.drawer.exploreScope}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </FlashlightCard>
              </ScrollReveal>
            ))}
          </FlashlightGroup>
        </Practice3DProvider>
      </div>

      <SolutionDrawer
        category={selectedCategory}
        totalCount={solutions.categories.length}
        onClose={() => setSelectedId(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </section>
  );
}
