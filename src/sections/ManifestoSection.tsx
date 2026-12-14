"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useMediaCapability } from "@/hooks/useMediaCapability";
import type { ManifestoStatement } from "@/types/gvs";

interface ManifestoSectionProps {
  title: string;
  statements: readonly ManifestoStatement[];
  marqueeItems: readonly string[];
  showMarquee: boolean;
}

function ScrubbedStatementSlide({
  statement,
  index,
  total,
  progress,
}: {
  statement: ManifestoStatement;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / total;
  const start = index * step;
  const end = (index + 1) * step;
  const midIn = start + step * 0.22;
  const midOut = end - step * 0.22;

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, midOut, end]
      : index === total - 1
        ? [start, midIn, 1]
        : [start, midIn, midOut, end],
    index === 0
      ? [1, 1, 0]
      : index === total - 1
        ? [0, 1, 1]
        : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    index === 0
      ? [0, midOut, end]
      : index === total - 1
        ? [start, midIn, 1]
        : [start, midIn, midOut, end],
    index === 0
      ? [0, 0, -28]
      : index === total - 1
        ? [28, 0, 0]
        : [28, 0, 0, -28]
  );

  return (
    <motion.blockquote
      style={{ opacity, y }}
      className="col-start-1 row-start-1 font-sans text-[clamp(2.35rem,5.2vw,5.1rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-ivory will-change-transform"
    >
      <span className="mr-3 text-gold" aria-hidden="true">
        ›
      </span>
      {statement.lead}{" "}
      <span className="text-gold">{statement.emphasis}</span>
      {statement.trailing ? ` ${statement.trailing}` : ""}
    </motion.blockquote>
  );
}

/**
 * Isolated sub-component so `useScroll({ target: scrollTrackRef })` ONLY runs
 * when the target container is unconditionally mounted in the DOM.
 */
function ManifestoPinnedCinema({
  title,
  statements,
}: {
  title: string;
  statements: readonly ManifestoStatement[];
}) {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (statements.length === 0) return;
    const rawIdx = Math.floor(latest * statements.length);
    const clamped = Math.min(statements.length - 1, Math.max(0, rawIdx));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  });

  const handleSelectStatement = (idx: number) => {
    setActiveIndex(idx);
    const track = scrollTrackRef.current;
    if (!track || statements.length <= 1) return;

    const maxTrackTravel = Math.max(0, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (idx + 0.35) / statements.length;
    scrollTo(trackTop + maxTrackTravel * targetProgress, { duration: 0.9 });
  };

  return (
    <div ref={scrollTrackRef} className="relative min-h-[420vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden px-12 pb-16 pt-24 xl:px-16">
        <PerspectiveGrid variant="band" />

        {/* Subtle Ghost Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="select-none font-sans text-[19vw] font-extrabold uppercase leading-none tracking-tighter text-ivory opacity-[0.03]">
            GVS
          </span>
        </div>

        {/* Right Edge Vertical Manifesto Progress Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        >
          {statements.map((stmt, idx) => (
            <span
              key={`rail-${stmt.id}`}
              className={`w-[2px] transition-all duration-300 ${
                idx === activeIndex ? "h-8 bg-gold" : "h-4 bg-hairline"
              }`}
            />
          ))}
        </div>

        {/* Top Bar — single visible heading matching aria-labelledby */}
        <div className="relative z-10 mx-auto flex w-full max-w-editorial items-center justify-between border-b border-hairline pb-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
            <span className="border border-hairline px-2 py-0.5">03</span>
            <h2 id="philosophy-heading">{title}</h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            TRADITIONAL × MODERN SOLUTIONS
          </p>
        </div>

        {/* Centered Continuous-Scrubbed Statement Stage */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-6xl text-center">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-gold/85 tabular-nums">
            0{activeIndex + 1} / 0{statements.length}
          </p>

          <div className="grid grid-cols-1 grid-rows-1 items-center">
            {statements.map((statement, idx) => (
              <ScrubbedStatementSlide
                key={statement.id}
                statement={statement}
                index={idx}
                total={statements.length}
                progress={smoothProgress}
              />
            ))}
          </div>
        </div>

        {/* Bottom Clickable Step Tabs — synced with Lenis track */}
        <div className="relative z-10 mx-auto flex w-full max-w-editorial items-center justify-between border-t border-hairline pt-4">
          <div
            role="tablist"
            aria-label="Philosophy statements"
            className="flex items-center gap-3"
          >
            {statements.map((stmt, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stmt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Statement 0${idx + 1}: ${stmt.lead}`}
                  onClick={() => handleSelectStatement(idx)}
                  className={`flex min-h-[40px] items-center gap-2 border px-3.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "border-gold bg-gold/15 text-gold"
                      : "border-hairline text-stone hover:border-hairline-hover hover:text-ivory"
                  }`}
                >
                  <span>0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            SCROLL OR SELECT STATEMENT
          </span>
        </div>
      </div>
    </div>
  );
}

export function ManifestoSection({
  title,
  statements,
  marqueeItems,
  showMarquee,
}: ManifestoSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isTallTabletPlus } = useMediaCapability();

  const enablePinnedCinema = Boolean(
    isTallTabletPlus && !prefersReducedMotion && statements.length > 0
  );

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 120,
    damping: 26,
  });
  const marqueeSkew = useTransform(smoothVelocity, [-1600, 1600], [-3, 3]);

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative border-b border-hairline bg-obsidian"
    >
      {enablePinnedCinema ? (
        <ManifestoPinnedCinema title={title} statements={statements} />
      ) : (
        <div className="mx-auto max-w-editorial px-6 py-20 sm:px-10 sm:py-24">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
              <span className="border border-hairline px-2 py-0.5">03</span>
              <h2 id="philosophy-heading">{title}</h2>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
              TRADITIONAL × MODERN SOLUTIONS
            </p>
          </div>

          <div className="divide-y divide-hairline">
            {statements.map((statement, index) => (
              <div key={statement.id} className="py-10">
                <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-gold/80">
                  0{index + 1} / 0{statements.length}
                </p>
                <blockquote className="font-sans text-2xl font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-ivory sm:text-4xl">
                  <span className="mr-2 text-gold" aria-hidden="true">
                    ›
                  </span>
                  {statement.lead}{" "}
                  <span className="text-gold">{statement.emphasis}</span>
                  {statement.trailing ? ` ${statement.trailing}` : ""}
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dual-Rail Velocity-Responsive Display Marquee */}
      {showMarquee && marqueeItems.length > 0 && (
        <div
          aria-label="Operating disciplines marquee"
          className="relative overflow-hidden border-t border-hairline bg-obsidian py-16 sm:py-20"
        >
          <PerspectiveGrid variant="band" />

          <div className="relative z-10 mx-auto mb-8 max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-stone">
              <span className="border border-hairline bg-elevated px-2.5 py-0.5 text-gold">
                PILLARS
              </span>
              <span>OPERATING DISCIPLINES</span>
            </div>
          </div>

          <motion.div
            style={prefersReducedMotion ? undefined : { skewX: marqueeSkew }}
            className="gvs-marquee-container gvs-marquee-mask relative z-10 overflow-hidden py-2"
          >
            {/* Track 1: Solid Editorial Display */}
            <div className="gvs-marquee-track items-center">
              <div className="flex shrink-0 items-center gap-12 pr-12">
                {marqueeItems.map((item) => (
                  <span
                    key={`primary-${item}`}
                    className="flex items-center gap-12 font-sans text-[clamp(2.2rem,5.4vw,4.9rem)] font-extrabold uppercase tracking-[-0.03em] text-ivory"
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 bg-elevated font-mono text-lg text-gold sm:h-12 sm:w-12"
                    >
                      ✦
                    </span>
                  </span>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="gvs-marquee-duplicate flex shrink-0 items-center gap-12 pr-12"
              >
                {marqueeItems.map((item) => (
                  <span
                    key={`dup-${item}`}
                    className="flex items-center gap-12 font-sans text-[clamp(2.2rem,5.4vw,4.9rem)] font-extrabold uppercase tracking-[-0.03em] text-ivory"
                  >
                    <span>{item}</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 bg-elevated font-mono text-lg text-gold sm:h-12 sm:w-12">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Track 2: Reverse Architectural Stroke Echo */}
            <div
              aria-hidden="true"
              className="gvs-marquee-track-reverse mt-5 hidden items-center sm:flex"
            >
              <div className="flex shrink-0 items-center gap-12 pr-12">
                {marqueeItems.map((item) => (
                  <span
                    key={`rev-a-${item}`}
                    className="flex items-center gap-12 font-sans text-[clamp(1.85rem,4.4vw,4rem)] font-extrabold uppercase tracking-[-0.03em] gvs-stroke-gold"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-sm text-gold/60">·</span>
                  </span>
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-12 pr-12">
                {marqueeItems.map((item) => (
                  <span
                    key={`rev-b-${item}`}
                    className="flex items-center gap-12 font-sans text-[clamp(1.85rem,4.4vw,4rem)] font-extrabold uppercase tracking-[-0.03em] gvs-stroke-gold"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-sm text-gold/60">·</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
