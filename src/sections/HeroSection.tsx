"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { HeroContent } from "@/types/gvs";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [selectedFocusId, setSelectedFocusId] = useState(
    hero.focusOptions[0]?.id ?? "hotel"
  );

  const selectedFocus =
    hero.focusOptions.find((option) => option.id === selectedFocusId) ??
    hero.focusOptions[0];

  const handleAnchor = (
    event: MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    event.preventDefault();
    scrollTo(target, { offset: -74 });
    if (window.location.hash !== target) {
      window.history.pushState(null, "", target);
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="hero-headline"
      className="relative overflow-hidden bg-canvas pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16 gvs-grid-bg"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Warm, Approachable Editorial Composition */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-hairline bg-pure px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-forest">
                {hero.eyebrow}
              </span>
            </div>

            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              splitBy="words"
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-forest italic"
              className="font-display text-[clamp(2.35rem,4.2vw,4.15rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink"
            />

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-sage">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton strength={6}>
                <a
                  href="#contact"
                  onClick={(e) => handleAnchor(e, "#contact")}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-emerald"
                >
                  <TextRoll text={hero.primaryCtaLabel} />
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <a
                href="#engagements"
                onClick={(e) => handleAnchor(e, "#engagements")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-hairline bg-pure px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-4 w-4 text-leaf" aria-hidden="true" />
              </a>
            </div>

            {/* Interactive Focus Preview Selector */}
            {hero.focusOptions.length > 0 && selectedFocus && (
              <div className="mt-7 rounded-2xl border border-hairline bg-pure/95 p-4 sm:p-5 shadow-sm">
                <div
                  role="tablist"
                  aria-label="Practice focus preview"
                  className="flex flex-wrap gap-2 border-b border-hairline pb-3.5"
                >
                  {hero.focusOptions.map((option) => {
                    const active = option.id === selectedFocus.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedFocusId(option.id)}
                        className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-forest text-canvas"
                            : "bg-mist text-slate-sage hover:text-forest"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-slate-sage">
                  {selectedFocus.detail}
                </p>
              </div>
            )}
          </div>

          {/* Right: Sunlit Google Flow Architectural Film + Daylight Atrium Frame */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-3xl border border-hairline bg-pure p-3 shadow-[0_24px_60px_rgba(18,56,40,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-mist">
                {prefersReducedMotion ? (
                  <Image
                    src="/images/hero-atrium.jpg"
                    alt="Sunlit modern white Scandinavian architectural atrium with indoor forest-green trees"
                    width={1280}
                    height={720}
                    priority
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster="/images/hero-atrium.jpg"
                    aria-label="Architectural sunlight moving gently through a modern white and forest-green pavilion"
                    className="h-full w-full object-cover"
                  >
                    <source src="/videos/hero-atrium.mp4" type="video/mp4" />
                  </video>
                )}
              </div>

              {/* Clean integrated caption row */}
              <div className="mt-3 grid gap-3 px-2 py-2 sm:grid-cols-3">
                {hero.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl bg-mist/80 px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-forest">
                      {pillar.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-sage">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
