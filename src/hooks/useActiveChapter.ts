"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition } from "@/types/gvs";

const FALLBACK_CHAPTER: ChapterDefinition = {
  id: "overview",
  number: "01",
  label: "OVERVIEW",
  navLabel: "Overview",
  includeInTopNav: false,
};

/**
 * Tracks the currently active editorial chapter based on a stable probe line
 * in the upper-middle viewport, compatible with both sticky multi-hundred-vh
 * scroll tracks and direct native/Lenis scrolling.
 */
export function useActiveChapter(
  chapters: readonly ChapterDefinition[]
): ChapterDefinition {
  const { lenis } = useSmoothScroll();
  const [active, setActive] = useState<ChapterDefinition>(
    chapters[0] ?? FALLBACK_CHAPTER
  );

  useEffect(() => {
    if (typeof window === "undefined" || chapters.length === 0) return;

    let rafId = 0;

    const computeActiveChapter = () => {
      rafId = 0;
      const probeY = Math.min(window.innerHeight * 0.36, 340);

      let matched: ChapterDefinition | undefined;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const chapter = chapters[i];
        if (!chapter) continue;

        const el = document.getElementById(chapter.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= 80) {
          matched = chapter;
          break;
        }
        if (rect.top <= probeY) {
          matched = chapter;
          break;
        }
      }

      const resolved = matched ?? chapters[0] ?? FALLBACK_CHAPTER;
      setActive((prev) => (prev.id === resolved.id ? prev : resolved));
    };

    const scheduleCompute = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeActiveChapter);
    };

    computeActiveChapter();

    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute, { passive: true });

    let unsubscribeLenis: (() => void) | undefined;
    if (lenis) {
      unsubscribeLenis = lenis.on("scroll", scheduleCompute);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      unsubscribeLenis?.();
    };
  }, [chapters, lenis]);

  return active;
}
