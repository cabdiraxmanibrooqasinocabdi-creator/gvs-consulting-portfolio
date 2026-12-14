"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition } from "@/types/gvs";

interface ChapterHUDProps {
  activeChapter: ChapterDefinition;
  totalChapters: number;
  descriptor?: string;
  isOverForest?: boolean;
}

/**
 * Clean floating chapter pill at bottom of desktop viewport showing current chapter & depth.
 */
export function ChapterHUD({
  activeChapter,
  totalChapters,
  descriptor = "GVS CONSULTING",
  isOverForest = false,
}: ChapterHUDProps) {
  const { lenis } = useSmoothScroll();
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
      setHidden(y < 140 || docHeight - scrollBottom <= 180);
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

  const paddedTotal = String(totalChapters).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden justify-center px-6 transition-opacity duration-300 lg:flex ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`flex items-center gap-5 rounded-full border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] shadow-sm backdrop-blur-md transition-colors duration-300 ${
          isOverForest
            ? "border-canvas/20 bg-forest/90 text-canvas"
            : "border-hairline bg-pure/90 text-slate-sage"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`font-semibold ${
              isOverForest ? "text-[#98D4B4]" : "text-forest"
            }`}
          >
            {activeChapter.number} / {paddedTotal}
          </span>
          <span className="opacity-40">—</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={activeChapter.id}
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`font-medium ${
                isOverForest ? "text-canvas" : "text-ink"
              }`}
            >
              {activeChapter.label}
            </motion.span>
          </AnimatePresence>
        </div>

        <span className="hidden xl:inline opacity-60">{descriptor}</span>

        <div className="flex items-center gap-2.5">
          <span className="inline-block h-[2px] w-12 overflow-hidden rounded-full bg-current/15">
            <motion.span
              className={`block h-full w-full origin-left ${
                isOverForest ? "bg-[#98D4B4]" : "bg-forest"
              }`}
              style={{ scaleX }}
            />
          </span>
          <span ref={pctRef} className="w-8 text-end tabular-nums">
            00%
          </span>
        </div>
      </div>
    </div>
  );
}
