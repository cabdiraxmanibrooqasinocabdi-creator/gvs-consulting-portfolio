"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isAccent: boolean;
}

interface DotMatrixWordmarkProps {
  text: string;
  className?: string;
}

/**
 * Interactive champagne-gold dot-matrix monumental wordmark rendered on a high-DPI canvas:
 * - Waits for `document.fonts.ready` for accurate typography sampling
 * - Starts particles scattered like orbital champagne-gold dust and coalesces into `GVS CONSULTING■` on viewport entry
 * - Reacts cleanly to hover repulsion and pauses offscreen via IntersectionObserver
 */
export function DotMatrixWordmark({
  text,
  className = "",
}: DotMatrixWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canvasSupported, setCanvasSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      setCanvasSupported(false);
      return;
    }

    if (!ctx) {
      setCanvasSupported(false);
      return;
    }

    const context = ctx;
    let dots: Dot[] = [];
    let rafId = 0;
    let width = 0;
    let height = 0;
    let isDisposed = false;
    let isVisible = true;
    let hasCoalesced = Boolean(prefersReducedMotion);
    const pointer = { x: -9999, y: -9999, active: false };

    const buildDots = (scatterOnFirstEntry: boolean) => {
      const rect = container.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      const isCompact = width < 640;
      const twoLine = isCompact && text.trim().includes(" ");
      height = twoLine
        ? 148
        : isCompact
          ? 110
          : Math.min(200, Math.max(130, Math.floor(width * 0.145)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) {
        setCanvasSupported(false);
        return;
      }

      const upper = text.toUpperCase();
      offCtx.clearRect(0, 0, width, height);
      offCtx.textBaseline = "middle";

      const hasDot = upper.endsWith(".");
      const baseText = hasDot ? upper.slice(0, -1) : upper;

      const computeFontSize = (sample: string, targetWidthRatio: number) => {
        let size = isCompact
          ? Math.floor(width / 5.4)
          : Math.min(144, Math.floor(width / 9.2));
        offCtx.font = `800 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
        const measured = offCtx.measureText(sample).width || width * 0.8;
        const maxWidth = width * targetWidthRatio;
        if (measured > maxWidth) {
          size = Math.max(24, Math.floor(size * (maxWidth / measured)));
        }
        return size;
      };

      let accentRegion = { xMin: -1, yMin: -1 };

      if (twoLine) {
        const words = baseText.split(/\s+/);
        const line1 = words[0] ?? baseText;
        const line2 = words.slice(1).join(" ") || "";
        const size = computeFontSize(
          line2.length > line1.length ? line2 : line1,
          0.86
        );
        offCtx.font = `800 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
        offCtx.textAlign = "center";

        offCtx.fillStyle = "#FFFFFF";
        offCtx.fillText(line1, width / 2, height * 0.31);
        offCtx.fillText(line2, width / 2, height * 0.69);

        if (hasDot) {
          const line2Width = offCtx.measureText(line2).width;
          const squareSize = Math.max(8, Math.floor(size * 0.19));
          const sx = Math.min(
            width - squareSize - 4,
            width / 2 + line2Width / 2 + 8
          );
          const sy = height * 0.69 + size * 0.16 - squareSize / 2;
          offCtx.fillStyle = "#E5C878";
          offCtx.fillRect(sx, sy, squareSize, squareSize);
          accentRegion = { xMin: sx - 2, yMin: sy - 2 };
        }
      } else {
        const size = computeFontSize(baseText, 0.88);
        offCtx.font = `800 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
        offCtx.textAlign = "center";
        offCtx.fillStyle = "#FFFFFF";
        offCtx.fillText(
          baseText,
          width / 2 - (hasDot ? size * 0.08 : 0),
          height / 2
        );

        if (hasDot) {
          const textW = offCtx.measureText(baseText).width;
          const squareSize = Math.max(10, Math.floor(size * 0.18));
          const sx = Math.min(
            width - squareSize - 4,
            width / 2 - size * 0.08 + textW / 2 + 10
          );
          const sy = height / 2 + size * 0.16 - squareSize / 2;
          offCtx.fillStyle = "#FFFFFF";
          offCtx.fillRect(sx, sy, squareSize, squareSize);
          accentRegion = { xMin: sx - 2, yMin: sy - 2 };
        }
      }

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = isCompact ? 4 : 5;
      const nextDots: Dot[] = [];

      let dotSeq = 0;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imageData[(y * width + x) * 4 + 3] ?? 0;
          if (alpha > 110) {
            const isAccent =
              accentRegion.xMin >= 0 &&
              x >= accentRegion.xMin &&
              y >= accentRegion.yMin;

            // Deterministic golden-ratio spiral dispersion for entry assembly
            let startX = x;
            let startY = y;
            if (scatterOnFirstEntry && !prefersReducedMotion) {
              const angle = dotSeq * 2.39996323;
              const spread = 14 + (dotSeq % 26);
              startX = x + Math.cos(angle) * spread;
              startY = y + Math.sin(angle) * spread;
            }
            dotSeq++;

            nextDots.push({
              homeX: x,
              homeY: y,
              x: startX,
              y: startY,
              vx: 0,
              vy: 0,
              isAccent,
            });
          }
        }
      }

      dots = nextDots;
    };

    const drawFrame = () => {
      if (isDisposed || !isVisible) {
        rafId = 0;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const radius = width < 640 ? 1.3 : 1.65;
      const repulseRadius = 88;
      let needsNext = false;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]!;

        if (!prefersReducedMotion && pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadius * repulseRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((repulseRadius - dist) / repulseRadius) * 2.5;
            dot.vx += (dx / dist) * force;
            dot.vy += (dy / dist) * force;
            needsNext = true;
          }
        }

        const homeDx = dot.homeX - dot.x;
        const homeDy = dot.homeY - dot.y;
        dot.vx = (dot.vx + homeDx * 0.12) * 0.76;
        dot.vy = (dot.vy + homeDy * 0.12) * 0.76;

        dot.x += dot.vx;
        dot.y += dot.vy;

        if (
          Math.abs(dot.vx) > 0.02 ||
          Math.abs(dot.vy) > 0.02 ||
          Math.abs(homeDx) > 0.12 ||
          Math.abs(homeDy) > 0.12
        ) {
          needsNext = true;
        }

        context.fillStyle = dot.isAccent ? "#F0DC9E" : "#E5C878";
        context.beginPath();
        context.arc(
          dot.x,
          dot.y,
          dot.isAccent ? radius * 1.15 : radius,
          0,
          Math.PI * 2
        );
        context.fill();
      }

      if (needsNext && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const kickLoop = () => {
      if (!isDisposed && isVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || !isVisible) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      kickLoop();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      kickLoop();
    };

    const handleResize = () => {
      if (isDisposed) return;
      buildDots(false);
      drawFrame();
    };

    const init = async () => {
      if (document.fonts?.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 250)),
        ]);
      }
      if (isDisposed) return;
      buildDots(!hasCoalesced);
      drawFrame();
    };

    void init();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let visibilityObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) {
            hasCoalesced = true;
            kickLoop();
          } else if (rafId !== 0) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "120px 0px" }
      );
      visibilityObserver.observe(container);
    }

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      isDisposed = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [text, prefersReducedMotion]);

  const upperText = text.toUpperCase();
  const baseText = upperText.endsWith(".") ? upperText.slice(0, -1) : upperText;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <span className="sr-only">{text}</span>

      {canvasSupported ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="mx-auto block cursor-crosshair select-none touch-pan-y"
        />
      ) : (
        <p
          aria-hidden="true"
          className="font-sans text-[clamp(2.5rem,9.5vw,8.75rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-gold"
        >
          {baseText}
          <span
            aria-hidden="true"
            className="ml-2 inline-block h-3.5 w-3.5 bg-gold-highlight sm:h-5 sm:w-5"
          />
        </p>
      )}
    </div>
  );
}
