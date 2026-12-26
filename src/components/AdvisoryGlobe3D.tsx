"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import createGlobe, { type Globe } from "cobe";
import { useReducedMotion } from "framer-motion";
import { canUseWebGL } from "@/lib/threeStudio";

const CORRIDOR_MARKERS = [
  { location: [59.3293, 18.0686] as [number, number], size: 0.055 }, // Stockholm (SV)
  { location: [52.3676, 4.9041] as [number, number], size: 0.055 }, // Amsterdam (NL)
  { location: [51.5072, -0.1276] as [number, number], size: 0.055 }, // London (EN)
  { location: [25.2048, 55.2708] as [number, number], size: 0.055 }, // Gulf / MENA (AR)
];

const CORRIDOR_ARCS = [
  {
    from: [59.3293, 18.0686] as [number, number],
    to: [52.3676, 4.9041] as [number, number],
  },
  {
    from: [52.3676, 4.9041] as [number, number],
    to: [51.5072, -0.1276] as [number, number],
  },
  {
    from: [51.5072, -0.1276] as [number, number],
    to: [25.2048, 55.2708] as [number, number],
  },
];

function GlobeFallbackSvg() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center p-4"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="h-40 w-40 text-forest/60"
      >
        <circle cx="90" cy="90" r="70" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="90" cy="90" rx="34" ry="70" stroke="currentColor" strokeWidth="0.75" />
        <ellipse cx="90" cy="90" rx="70" ry="26" stroke="currentColor" strokeWidth="0.75" />
        <line x1="20" y1="90" x2="160" y2="90" stroke="currentColor" strokeWidth="0.65" />
        <circle cx="98" cy="48" r="3" fill="currentColor" />
        <circle cx="88" cy="56" r="3" fill="currentColor" />
        <circle cx="118" cy="76" r="3" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Unboxed monochrome interactive Cobe v2.2.1 WebGL GlobePulse corridor stage
 * (inspired by 21st.dev @shuding/cobe-globe-pulse). Floats cleanly in alabaster
 * negative space with subtle concentric pulse rings and EN / SV / NL / AR corridors.
 */
export function AdvisoryGlobe3D() {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(0.65);
  const dragRef = useRef({ active: false, lastX: 0 });
  const [webglReady, setWebglReady] = useState(true);
  const [animActive, setAnimActive] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    if (!canUseWebGL()) {
      setWebglReady(false);
      return;
    }

    let globe: Globe | null = null;
    let rafId = 0;
    let inView = false;
    let disposed = false;
    let lastSize = 0;

    const mount = () => {
      const rect = wrapper.getBoundingClientRect();
      const size = Math.max(
        190,
        Math.min(256, Math.round(Math.min(rect.width || 240, rect.height || rect.width || 240)))
      );
      if (globe && size === lastSize) return;
      lastSize = size;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;

      if (globe) {
        globe.destroy();
        globe = null;
      }

      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size,
          height: size,
          phi: phiRef.current,
          theta: 0.3,
          dark: 0,
          diffuse: 1.25,
          mapSamples: 14000,
          mapBrightness: 5.8,
          baseColor: [0.96, 0.96, 0.95],
          markerColor: [0.06, 0.07, 0.08],
          glowColor: [0.92, 0.92, 0.9],
          arcColor: [0.16, 0.17, 0.19],
          arcWidth: 0.48,
          arcHeight: 0.24,
          markers: CORRIDOR_MARKERS,
          arcs: CORRIDOR_ARCS,
        });
      } catch {
        setWebglReady(false);
      }
    };

    const tick = () => {
      rafId = 0;
      if (disposed || !inView || document.hidden || prefersReducedMotion) {
        setAnimActive(false);
        return;
      }
      if (!dragRef.current.active) {
        phiRef.current += 0.0042;
      }
      globe?.update({ phi: phiRef.current });
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (disposed || prefersReducedMotion || !inView || document.hidden) return;
      if (!rafId) {
        setAnimActive(true);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setAnimActive(false);
    };

    mount();

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => mount());
      ro.observe(wrapper);
    }

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          inView = Boolean(entry?.isIntersecting);
          if (inView) start();
          else stop();
        },
        { threshold: 0.05 }
      );
      io.observe(wrapper);
    }

    return () => {
      disposed = true;
      stop();
      ro?.disconnect();
      io?.disconnect();
      globe?.destroy();
    };
  }, [prefersReducedMotion]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = true;
    dragRef.current.lastX = event.clientX;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.lastX;
    dragRef.current.lastX = event.clientX;
    phiRef.current += dx * 0.008;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="mt-10 border-t border-hairline pt-7">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-sage">
        <span className="font-semibold text-forest">
          ADVISORY CORRIDORS · 3D
        </span>
        <span>EN · SV · NL · AR</span>
      </div>

      {/* Unboxed floating GlobePulse silhouette */}
      <div
        ref={wrapperRef}
        data-cursor-label="DRAG"
        data-animation-active={animActive ? "true" : "false"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{ touchAction: "pan-y" }}
        className="relative mx-auto my-3 flex h-[240px] w-full max-w-[280px] cursor-grab items-center justify-center active:cursor-grabbing sm:h-[264px]"
      >
        {/* Subtle concentric orbital radar rings (21st.dev GlobePulse aesthetic) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[218px] w-[218px] rounded-full border border-ink/[0.08]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[252px] w-[252px] rounded-full border border-dashed border-ink/[0.06]"
        />
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="relative z-[1] block max-w-full"
          />
        ) : (
          <GlobeFallbackSvg />
        )}
      </div>

      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-sage">
        CROSS-BORDER ADVISORY CORRIDORS · REMOTE &amp; PROJECT-BASED
      </p>
    </div>
  );
}
