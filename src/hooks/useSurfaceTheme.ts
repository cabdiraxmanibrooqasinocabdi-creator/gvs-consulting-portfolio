"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export interface SurfaceThemeState {
  isHeaderOverForest: boolean;
  isHudOverForest: boolean;
}

export const SURFACE_INVALIDATE_EVENT = "gvs:surface-invalidate";

/**
 * Detects when the top navigation bar or bottom chapter pill overlaps a
 * deep Forest Green band (`data-forest-surface="true"`), swapping header ink seamlessly
 * between Daylight Ink `#111C17` and Ivory `#FAFBF9`.
 */
export function useSurfaceTheme(): SurfaceThemeState {
  const { lenis } = useSmoothScroll();
  const [state, setState] = useState<SurfaceThemeState>({
    isHeaderOverForest: false,
    isHudOverForest: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const forestEls = Array.from(
        document.querySelectorAll<HTMLElement>("[data-forest-surface='true']")
      );

      const headerProbeY = 40;
      const hudTopY = window.innerHeight * 0.35;
      const hudBottomY = window.innerHeight * 0.65;

      let headerForest = false;
      let hudForest = false;

      for (const el of forestEls) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        // Only full-bleed dark bands (Approach obsidian band, Footer) invert global header/HUD
        if (rect.width < window.innerWidth * 0.8) continue;

        if (rect.top <= headerProbeY && rect.bottom >= headerProbeY) {
          headerForest = true;
        }
        if (rect.top <= hudBottomY && rect.bottom >= hudTopY) {
          hudForest = true;
        }
      }

      setState((prev) =>
        prev.isHeaderOverForest === headerForest &&
        prev.isHudOverForest === hudForest
          ? prev
          : { isHeaderOverForest: headerForest, isHudOverForest: hudForest }
      );
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener(SURFACE_INVALIDATE_EVENT, schedule);

    let unsubscribeLenis: (() => void) | undefined;
    if (lenis) {
      unsubscribeLenis = lenis.on("scroll", schedule);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(SURFACE_INVALIDATE_EVENT, schedule);
      unsubscribeLenis?.();
    };
  }, [lenis]);

  return state;
}
