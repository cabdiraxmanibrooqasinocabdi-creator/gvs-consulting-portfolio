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
 * Unobtrusive Vertical Architectural Edge Rail (v14).
 * Docked inside the right viewport margin (`end-2.5 top-1/2 -translate-y-1/2`)
 * so it NEVER collides with 35mm architectural plates, headlines, or GLSL shaders.
 */
export function ChapterHUD({
  chapters,
  activeChapter,
  totalChapters,
  isOverForest = false,
}: ChapterHUDProps) {
  const { lenis, scrollTo } = useSmoothScroll();
  const [hidden, setHidden] = useState(true);
  const pctRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scaleY, "change", (latest) => {
    if (!pctRef.current) return;
    const pct = Math.min(100, Math.max(0, Math.round(latest * 100)));
    pctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
  });

  useEffect(() => {
    const checkVisibility = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const scrollBottom = y + window.innerHeight;
      setHidden(y < 520 || docHeight - scrollBottom <= 200);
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
      className={`fixed end-2.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center transition-opacity duration-300 lg:flex ${
        hidden
          ? "pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100"
          : "pointer-events-auto opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center gap-1 border px-1 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] backdrop-blur-sm transition-colors duration-300 ${
          isOverForest
            ? "border-canvas/30 bg-[#121418]/90 text-canvas"
            : "gvs-shadow-sm border-hairline bg-pure/92 text-slate-sage"
        }`}
      >
        {/* Vertical 01-07 Segmented Rail */}
        <div className="flex flex-col items-center gap-0.5">
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                title={`${chapter.number} — ${chapter.label}`}
                aria-label={`${chapter.number} ${chapter.label}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleNavigate(chapter.id)}
                className={`group relative flex h-6 w-6 items-center justify-center tabular-nums transition-colors duration-200 ${
                  isActive
                    ? isOverForest
                      ? "bg-canvas font-semibold text-forest"
                      : "bg-forest font-semibold text-canvas"
                    : isOverForest
                      ? "text-canvas/65 hover:bg-canvas/10 hover:text-canvas"
                      : "text-slate-sage hover:bg-mist hover:text-ink"
                }`}
              >
                <span>{chapter.number}</span>
                {/* Hover architectural tooltip extending cleanly into the left space */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute end-full me-2.5 whitespace-nowrap border px-2.5 py-1 text-[9px] tracking-[0.18em] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    isOverForest
                      ? "border-canvas/30 bg-[#121418]/95 text-canvas"
                      : "gvs-shadow-sm border-hairline bg-pure text-ink"
                  }`}
                >
                  {chapter.number} / {paddedTotal} — {chapter.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Vertical Scroll Progress Hairline */}
        <span className="my-1.5 block h-10 w-[1.5px] overflow-hidden bg-current/20">
          <motion.span
            className={`block h-full w-full origin-top ${
              isOverForest ? "bg-canvas" : "bg-forest"
            }`}
            style={{ scaleY }}
          />
        </span>

        {/* Compact Scroll Percentage */}
        <span
          ref={pctRef}
          className="text-[8.5px] tracking-normal tabular-nums opacity-80"
        >
          00%
        </span>
      </div>
    </nav>
  );
}
