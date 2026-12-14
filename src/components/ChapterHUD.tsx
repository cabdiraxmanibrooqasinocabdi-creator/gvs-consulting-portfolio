"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { StockholmClock } from "@/components/StockholmClock";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition } from "@/types/gvs";

interface ChapterHUDProps {
  activeChapter: ChapterDefinition;
  totalChapters: number;
  isOverLight?: boolean;
}

/**
 * Transparent floating bottom-frame HUD integrated with the perimeter drafting border.
 * Uses opacity crossfades for dark/light contrast transitions and mutates the numeric
 * percentage ref inside Framer Motion's spring callback to avoid per-frame React renders.
 */
export function ChapterHUD({
  activeChapter,
  totalChapters,
  isOverLight = false,
}: ChapterHUDProps) {
  const { lenis } = useSmoothScroll();
  const [nearBottom, setNearBottom] = useState(false);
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
    const checkBottom = () => {
      const docHeight = document.documentElement.scrollHeight;
      const scrollBottom = window.scrollY + window.innerHeight;
      setNearBottom(docHeight - scrollBottom <= 180);
    };

    checkBottom();
    window.addEventListener("scroll", checkBottom, { passive: true });
    window.addEventListener("resize", checkBottom, { passive: true });
    const unsubLenis = lenis?.on("scroll", checkBottom);

    return () => {
      window.removeEventListener("scroll", checkBottom);
      window.removeEventListener("resize", checkBottom);
      unsubLenis?.();
    };
  }, [lenis]);

  const paddedTotal = String(totalChapters).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-4 bottom-4 z-30 hidden transition-opacity duration-300 lg:block ${
        nearBottom ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`relative flex h-9 items-center justify-between overflow-hidden px-4 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
          isOverLight ? "text-obsidian/85" : "text-stone"
        }`}
      >
        {/* Crossfading bottom HUD backdrops */}
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/75 to-transparent transition-opacity duration-300 ${
            isOverLight ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory/95 via-ivory/80 to-transparent transition-opacity duration-300 ${
            isOverLight ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="relative z-10 flex items-center gap-4">
          <span
            ref={pctRef}
            className={`min-w-[2.6rem] tabular-nums ${
              isOverLight ? "text-obsidian" : "text-ivory/85"
            }`}
          >
            00%
          </span>
          <span className={isOverLight ? "text-obsidian/60" : "text-gold"}>
            {activeChapter.number} / {paddedTotal}
          </span>
          <span className={isOverLight ? "text-obsidian/40" : "text-stone"}>
            —
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeChapter.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className={isOverLight ? "text-obsidian" : "text-ivory"}
            >
              {activeChapter.label}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <span>STO 59.33°N 18.07°E</span>
          <span className={isOverLight ? "text-obsidian/40" : "text-gold/60"}>
            ·
          </span>
          <StockholmClock
            className={isOverLight ? "text-obsidian" : "text-ivory/90"}
          />
        </div>
      </div>

      {/* Hairline bottom scroll progress bar seated inside frame */}
      <div
        className={`h-[2px] w-full ${
          isOverLight ? "bg-obsidian/15" : "bg-hairline"
        }`}
      >
        <motion.div
          className={`h-full origin-left ${
            isOverLight ? "bg-obsidian" : "bg-gold"
          }`}
          style={{ scaleX }}
        />
      </div>
    </div>
  );
}
