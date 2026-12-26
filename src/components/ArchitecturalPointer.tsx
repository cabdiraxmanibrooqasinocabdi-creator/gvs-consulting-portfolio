"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Restrained desktop architectural pointer badge.
 * Stays invisible (and runs 0 RAF frames) during normal reading; activates ONLY
 * while hovering interactive surfaces marked with `data-cursor-label` (e.g. RIPPLE,
 * INSPECT, OPEN BRIEF, DRAG). Disabled on coarse/touch pointers and reduced motion.
 */
export function ArchitecturalPointer() {
  const prefersReducedMotion = useReducedMotion();
  const badgeRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const labelRef = useRef<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (typeof window.matchMedia !== "function") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const target = { x: -200, y: -200 };
    const current = { x: -200, y: -200 };
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.24;
      current.y += dy * 0.24;

      const el = badgeRef.current;
      if (el) {
        el.style.transform = `translate3d(${(current.x + 16).toFixed(1)}px, ${(current.y + 16).toFixed(1)}px, 0)`;
      }

      if (labelRef.current && (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resolveLabel = (node: EventTarget | null): string | null => {
      if (!(node instanceof Element)) return null;
      const tagged = node.closest<HTMLElement>("[data-cursor-label]");
      return tagged?.getAttribute("data-cursor-label") || null;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const next = resolveLabel(event.target);

      if (next !== labelRef.current) {
        labelRef.current = next;
        setLabel(next);
        if (next) {
          current.x = event.clientX;
          current.y = event.clientY;
        }
      }

      if (next) {
        target.x = event.clientX;
        target.y = event.clientY;
        schedule();
      }
    };

    const onPointerLeave = () => {
      if (labelRef.current !== null) {
        labelRef.current = null;
        setLabel(null);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={badgeRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden select-none items-center gap-1.5 border border-canvas/35 bg-forest/92 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-canvas shadow-[0_8px_24px_rgba(0,0,0,0.32)] backdrop-blur-sm transition-opacity duration-150 lg:inline-flex ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="inline-block h-1.5 w-1.5 bg-canvas" />
      <span>{label ?? ""}</span>
    </div>
  );
}
