"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition } from "@/types/gvs";

interface ChapterHUDProps {
  chapters: readonly ChapterDefinition[];
  activeChapter: ChapterDefinition;
  totalChapters: number;
  descriptor?: string;
  isOverForest?: boolean;
}

/**
 * Interactive Segmented Field Dock (MengTo/Skills: ui/segmented-field-menu).
 * Stays hidden while the Hero primary stage is in view (`y < 520`), displays
 * clickable 01-07 chapter segments with active plate inversion, instant chapter
 * label readout (no blank AnimatePresence gap), progress bar, and scroll percent.
 */
export function ChapterHUD({
  chapters,
  activeChapter,
  totalChapters,
  descriptor = "GVS CONSULTING",
  isOverForest = false,
}: ChapterHUDProps) {
  const { lenis, scrollTo } = useSmoothScroll();
  const [hidden, setHidden] = useState(true);
  const pctRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scaleX, "change", (latest) => {
    if (!pctRef.current) return;
    const pct = Math.min(100, Math.max(0, Math.round(latest * 100)));
    pctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
  });

  useEffect(() => {
    const checkVisibility = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const scrollBottom = y + window.innerHeight;
      setHidden(y < 520 || docHeight - scrollBottom <= 220);
    };

    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility, { passive: true });
    const unsubLenis = lenis?.on("scroll", checkVisibility);

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
      unsubLenis?.();
    };
  }, [lenis]);

  const handleNavigate = (chapterId: string) => {
    const target = `#${chapterId}`;
    scrollTo(target, { offset: -64 });
    if (window.location.hash !== target) {
      window.history.pushState(null, "", target);
    }
  };

  const paddedTotal = String(totalChapters).padStart(2, "0");

  return (
    <nav
      aria-label="Section quick navigation"
      className={`fixed inset-x-0 bottom-5 z-30 hidden justify-center px-6 transition-opacity duration-300 lg:flex ${
        hidden
          ? "pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100"
          : "pointer-events-auto opacity-100"
      }`}
    >
      <div
        className={`flex items-center gap-4 border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-sm transition-colors duration-300 ${
          isOverForest
            ? "border-canvas/35 bg-[#121418]/95 text-canvas shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            : "gvs-shadow-md border-hairline bg-pure/95 text-slate-sage"
        }`}
      >
        {/* Interactive 01-07 Segmented Chapter Selector */}
        <div className="flex items-center gap-0.5 border-e border-current/15 pe-3">
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                aria-label={`${chapter.number} ${chapter.label}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleNavigate(chapter.id)}
                className={`min-h-[26px] min-w-[26px] px-1.5 text-[10px] tabular-nums transition-colors duration-200 ${
                  isActive
                    ? isOverForest
                      ? "bg-canvas font-semibold text-forest"
                      : "bg-forest font-semibold text-canvas"
                    : isOverForest
                      ? "text-canvas/75 hover:bg-canvas/10 hover:text-canvas"
                      : "text-slate-sage hover:bg-mist hover:text-ink"
                }`}
              >
                {chapter.number}
              </button>
            );
          })}
        </div>

        {/* Instant Active Chapter Readout */}
        <div className="flex items-center gap-2">
          <span
            className={`font-semibold tabular-nums ${
              isOverForest ? "text-[#D4D6D2]" : "text-forest"
            }`}
          >
            {activeChapter.number} / {paddedTotal}
          </span>
          <span className="opacity-40">—</span>
          <span
            className={`font-medium transition-colors ${
              isOverForest ? "text-canvas" : "text-ink"
            }`}
          >
            {activeChapter.label}
          </span>
        </div>

        <span className="hidden opacity-60 xl:inline">{descriptor}</span>

        {/* Scroll Progress Gauge */}
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-[1px] w-12 overflow-hidden bg-current/20">
            <motion.span
              className={`block h-full w-full origin-left ${
                isOverForest ? "bg-[#D4D6D2]" : "bg-forest"
              }`}
              style={{ scaleX }}
            />
          </span>
          <span ref={pctRef} className="w-8 text-end tabular-nums">
            00%
          </span>
        </div>
      </div>
    </nav>
  );
}
