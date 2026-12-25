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
        className="h-36 w-36 text-forest/65"
      >
        <circle cx="90" cy="90" r="70" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="90" cy="90" rx="34" ry="70" stroke="currentColor" strokeWidth="0.8" />
        <ellipse cx="90" cy="90" rx="70" ry="26" stroke="currentColor" strokeWidth="0.8" />
        <line x1="20" y1="90" x2="160" y2="90" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="98" cy="48" r="3" fill="currentColor" />
        <circle cx="88" cy="56" r="3" fill="currentColor" />
        <circle cx="118" cy="76" r="3" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Monochrome interactive Cobe v2.2.1 WebGL globe illustrating GVS Consulting's
 * cross-border multilingual advisory corridors (EN / SV / NL / AR) — never claiming
 * physical branch offices (MengTo/Skills: web-design/cobejs).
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
      const size = Math.max(180, Math.min(232, Math.round(Math.min(rect.width || 220, rect.height || rect.width || 220))));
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
        // cobe multiplies width/height by devicePixelRatio internally — pass logical CSS pixels
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size,
          height: size,
          phi: phiRef.current,
          theta: 0.32,
          dark: 0,
          diffuse: 1.25,
          mapSamples: 14000,
          mapBrightness: 5.6,
          baseColor: [0.95, 0.95, 0.94],
          markerColor: [0.07, 0.08, 0.09],
          glowColor: [0.9, 0.9, 0.88],
          arcColor: [0.18, 0.19, 0.21],
          arcWidth: 0.45,
          arcHeight: 0.22,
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
        phiRef.current += 0.0045;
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
      ro = new ResizeObserver(() => {
        mount();
      });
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
    <div className="gvs-shadow-sm mt-8 border border-hairline bg-pure">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-sage">
        <span className="font-semibold text-forest">
          ADVISORY CORRIDORS · 3D
        </span>
        <span>EN / SV / NL / AR</span>
      </div>

      <div
        ref={wrapperRef}
        data-animation-active={animActive ? "true" : "false"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{ touchAction: "pan-y" }}
        className="mx-auto flex h-[220px] w-full max-w-[300px] cursor-grab items-center justify-center py-2 active:cursor-grabbing sm:h-[250px]"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="block max-w-full"
          />
        ) : (
          <GlobeFallbackSvg />
        )}
      </div>

      <div className="border-t border-hairline px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-sage">
        CROSS-BORDER ADVISORY CORRIDORS · REMOTE &amp; PROJECT-BASED
      </div>
    </div>
  );
}
