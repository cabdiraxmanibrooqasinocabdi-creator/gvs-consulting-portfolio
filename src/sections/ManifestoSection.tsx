"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { KineticMarquee } from "@/components/KineticMarquee";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useMediaCapability } from "@/hooks/useMediaCapability";
import { SURFACE_INVALIDATE_EVENT } from "@/hooks/useSurfaceTheme";
import type { ManifestoStatement } from "@/types/gvs";

interface ManifestoSectionProps {
  title: string;
  statements: readonly ManifestoStatement[];
  marqueeItems: readonly string[];
  showMarquee: boolean;
}

function ScrubbedWord({
  word,
  wordIndex,
  totalWords,
  bandStart,
  bandEnd,
  progress,
  highlight,
}: {
  word: string;
  wordIndex: number;
  totalWords: number;
  bandStart: number;
  bandEnd: number;
  progress: MotionValue<number>;
  highlight: boolean;
}) {
  const span = bandEnd - bandStart;
  const wordWindowStart =
    bandStart + (wordIndex / Math.max(1, totalWords)) * (span * 0.36);
  const wordWindowEnd = Math.min(bandEnd, wordWindowStart + span * 0.14);

  const opacity = useTransform(
    progress,
    [wordWindowStart, wordWindowEnd],
    [0.2, 1]
  );
  const y = useTransform(
    progress,
    [wordWindowStart, wordWindowEnd],
    [10, 0]
  );

  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.26em] inline-block will-change-transform ${
        highlight ? "text-gold" : "text-ivory"
      }`}
    >
      {word}
    </motion.span>
  );
}

function ScrubbedStatementSlide({
  statement,
  index,
  total,
  progress,
  isActive,
}: {
  statement: ManifestoStatement;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActive: boolean;
}) {
  const step = 1 / total;
  const start = index * step;
  const end = (index + 1) * step;
  const midIn = start + step * 0.14;
  const midOut = end - step * 0.16;

  const blockOpacity = useTransform(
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

  const blockY = useTransform(
    progress,
    index === 0
      ? [0, midOut, end]
      : index === total - 1
        ? [start, midIn, 1]
        : [start, midIn, midOut, end],
    index === 0
      ? [0, 0, -24]
      : index === total - 1
        ? [24, 0, 0]
        : [24, 0, 0, -24]
  );

  const leadWords = statement.lead.split(" ").filter(Boolean);
  const emphasisWords = statement.emphasis.split(" ").filter(Boolean);
  const trailingWords = (statement.trailing ?? "").split(" ").filter(Boolean);
  const totalWords =
    leadWords.length + emphasisWords.length + trailingWords.length;

  return (
    <motion.blockquote
      style={{ opacity: blockOpacity, y: blockY }}
      className="col-start-1 row-start-1 font-sans text-[clamp(2.25rem,5vw,5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] will-change-transform"
    >
      <span className="sr-only">
        {`${statement.lead} ${statement.emphasis}${
          statement.trailing ? ` ${statement.trailing}` : ""
        }`}
      </span>
      <span aria-hidden="true" className="inline">
        <span className="mr-3 text-gold">›</span>
        {leadWords.map((word, wIdx) => (
          <ScrubbedWord
            key={`l-${wIdx}`}
            word={word}
            wordIndex={wIdx}
            totalWords={totalWords}
            bandStart={start}
            bandEnd={end}
            progress={progress}
            highlight={false}
          />
        ))}
        {emphasisWords.map((word, wIdx) => (
          <ScrubbedWord
            key={`e-${wIdx}`}
            word={word}
            wordIndex={leadWords.length + wIdx}
            totalWords={totalWords}
            bandStart={start}
            bandEnd={end}
            progress={progress}
            highlight
          />
        ))}
        {trailingWords.map((word, wIdx) => (
          <ScrubbedWord
            key={`t-${wIdx}`}
            word={word}
            wordIndex={leadWords.length + emphasisWords.length + wIdx}
            totalWords={totalWords}
            bandStart={start}
            bandEnd={end}
            progress={progress}
            highlight={false}
          />
        ))}
        {isActive && <span className="gvs-caret" />}
      </span>
    </motion.blockquote>
  );
}

/**
 * Desktop Pinned Manifesto Theater (`min-h-[460vh]`) featuring progressive per-word scrub,
 * blinking champagne-gold editorial cursor caret, and a Warm Ivory circular iris climax
 * on statement 04 that dynamically inverts global chrome contrast.
 */
function ManifestoPinnedCinema({
  title,
  statements,
}: {
  title: string;
  statements: readonly ManifestoStatement[];
}) {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);
  const lastLightRef = useRef(false);
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isIrisLight, setIsIrisLight] = useState(false);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Circular iris expands from center on final statement (0.76 -> 0.96)
  const irisClipPath = useTransform(smoothProgress, (val) => {
    const t = Math.max(0, Math.min(1, (val - 0.76) / 0.2));
    const radiusPct = (t * 135).toFixed(1);
    return `circle(${radiusPct}% at 50% 50%)`;
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (statements.length === 0) return;
    const rawIdx = Math.floor(latest * statements.length);
    const clamped = Math.min(statements.length - 1, Math.max(0, rawIdx));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));

    const el = irisRef.current;
    if (el) {
      const t = Math.max(0, Math.min(1, (latest - 0.76) / 0.2));
      const isLight = t >= 0.42;
      el.dataset.clipTopPct = isLight ? "0" : "100";
      if (lastLightRef.current !== isLight) {
        lastLightRef.current = isLight;
        setIsIrisLight(isLight);
        window.dispatchEvent(new CustomEvent(SURFACE_INVALIDATE_EVENT));
      }
    }
  });

  useEffect(() => {
    const irisEl = irisRef.current;
    return () => {
      if (irisEl) {
        irisEl.dataset.clipTopPct = "100";
        window.dispatchEvent(new CustomEvent(SURFACE_INVALIDATE_EVENT));
      }
    };
  }, []);

  const handleSelectStatement = (idx: number) => {
    setActiveIndex(idx);
    const track = scrollTrackRef.current;
    if (!track || statements.length <= 1) return;

    const maxTrackTravel = Math.max(0, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetProgress =
      idx === statements.length - 1 ? 0.96 : (idx + 0.35) / statements.length;
    scrollTo(trackTop + maxTrackTravel * targetProgress, { duration: 0.95 });
  };

  const finalStatement = statements[statements.length - 1];

  return (
    <div ref={scrollTrackRef} className="relative min-h-[460vh]">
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

        {/* Circular Iris Climax Warm Ivory Reveal Overlay */}
        {finalStatement && (
          <motion.div
            ref={irisRef}
            aria-hidden="true"
            data-light-surface="true"
            data-clip-top-pct="100"
            style={{ clipPath: irisClipPath }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-[#F4F1EA] px-12 pb-16 pt-24 text-[#0A0A0A] will-change-[clip-path] xl:px-16"
          >
            <div aria-hidden="true" className="h-10 shrink-0" />

            <div className="mx-auto my-auto max-w-6xl text-center">
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-[#B89B4D]">
                0{statements.length} / 0{statements.length}
              </p>
              <p className="font-sans text-[clamp(2.35rem,5.2vw,5.1rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-[#0A0A0A]">
                <span className="mr-3 text-[#B89B4D]">›</span>
                {finalStatement.lead}{" "}
                <span className="text-[#B89B4D]">{finalStatement.emphasis}</span>
                {finalStatement.trailing ? ` ${finalStatement.trailing}` : ""}
              </p>
            </div>

            <div aria-hidden="true" className="h-12 shrink-0" />
          </motion.div>
        )}

        {/* Right Edge Vertical Manifesto Progress Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        >
          {statements.map((stmt, idx) => (
            <span
              key={`rail-${stmt.id}`}
              className={`w-[2px] transition-all duration-300 ${
                idx === activeIndex
                  ? isIrisLight
                    ? "h-8 bg-[#0A0A0A]"
                    : "h-8 bg-gold"
                  : isIrisLight
                    ? "h-4 bg-[#0A0A0A]/20"
                    : "h-4 bg-hairline"
              }`}
            />
          ))}
        </div>

        {/* Top Bar — single visible heading matching aria-labelledby */}
        <div
          className={`relative z-30 mx-auto flex w-full max-w-editorial items-center justify-between border-b pb-4 transition-colors duration-300 ${
            isIrisLight ? "border-[#0A0A0A]/15" : "border-hairline"
          }`}
        >
          <div
            className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] transition-colors duration-300 ${
              isIrisLight ? "text-[#0A0A0A]" : "text-gold"
            }`}
          >
            <span
              className={`border px-2 py-0.5 ${
                isIrisLight ? "border-[#0A0A0A]/25" : "border-hairline"
              }`}
            >
              03
            </span>
            <h2 id="philosophy-heading">{title}</h2>
          </div>
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
              isIrisLight ? "text-[#0A0A0A]/70" : "text-stone"
            }`}
          >
            {isIrisLight ? "RESOLUTION MANDATE" : "TRADITIONAL × MODERN SOLUTIONS"}
          </p>
        </div>

        {/* Centered Per-Word Scrubbed Statement Stage */}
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
                isActive={idx === activeIndex}
              />
            ))}
          </div>
        </div>

        {/* Bottom Clickable Step Tabs — above iris overlay with adaptive ink */}
        <div
          className={`relative z-30 mx-auto flex w-full max-w-editorial items-center justify-between border-t pt-4 transition-colors duration-300 ${
            isIrisLight ? "border-[#0A0A0A]/15" : "border-hairline"
          }`}
        >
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
                    isIrisLight
                      ? isActive
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F1EA]"
                        : "border-[#0A0A0A]/25 text-[#0A0A0A]/75 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                      : isActive
                        ? "border-gold bg-gold/20 text-gold"
                        : "border-hairline bg-obsidian/70 text-stone hover:border-hairline-hover hover:text-ivory"
                  }`}
                >
                  <span>0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          <span
            className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
              isIrisLight ? "text-[#0A0A0A]/70" : "text-stone"
            }`}
          >
            {isIrisLight
              ? "PROJECT-BASED ADVISORY · CONTINUE ↓"
              : "SCROLL OR SELECT STATEMENT"}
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

      {/* Dual-Rail Directional Velocity Marquee */}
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

          <div className="relative z-10">
            <KineticMarquee items={marqueeItems} separator="✦" speedPxPerSec={56} />
            <KineticMarquee
              items={marqueeItems}
              separator="·"
              reverse
              speedPxPerSec={42}
              variant="stroke-gold"
              className="mt-3 hidden sm:block"
            />
          </div>
        </div>
      )}
    </section>
  );
}
