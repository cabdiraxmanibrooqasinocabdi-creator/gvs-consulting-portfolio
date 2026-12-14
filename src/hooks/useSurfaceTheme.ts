"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export interface SurfaceThemeState {
  isHeaderOverLight: boolean;
  isHudOverLight: boolean;
}

export const SURFACE_INVALIDATE_EVENT = "gvs:surface-invalidate";

/**
 * Detects when the top fixed navigation bar (`44px`) or bottom floating HUD
 * overlaps a Warm Ivory (`data-light-surface="true"`) container, accounting
 * for dynamic CSS clipPath wipes via optional `dataset.clipTopPct`.
 */
export function useSurfaceTheme(): SurfaceThemeState {
  const { lenis } = useSmoothScroll();
  const [state, setState] = useState<SurfaceThemeState>({
    isHeaderOverLight: false,
    isHudOverLight: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const lightEls = Array.from(
        document.querySelectorAll<HTMLElement>("[data-light-surface='true']")
      );

      const headerProbeY = 44;
      const hudProbeY = window.innerHeight - 36;

      let headerLight = false;
      let hudLight = false;

      for (const el of lightEls) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        const clipTopPct = Number(el.dataset.clipTopPct ?? "0");
        const clampedClip = Number.isFinite(clipTopPct)
          ? Math.max(0, Math.min(100, clipTopPct))
          : 0;

        if (clampedClip >= 98) continue;

        const visibleTop = rect.top + (rect.height * clampedClip) / 100;
        const visibleBottom = rect.bottom;

        if (visibleTop <= headerProbeY && visibleBottom >= headerProbeY) {
          headerLight = true;
        }
        if (visibleTop <= hudProbeY && visibleBottom >= hudProbeY) {
          hudLight = true;
        }
      }

      setState((prev) =>
        prev.isHeaderOverLight === headerLight && prev.isHudOverLight === hudLight
          ? prev
          : { isHeaderOverLight: headerLight, isHudOverLight: hudLight }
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
