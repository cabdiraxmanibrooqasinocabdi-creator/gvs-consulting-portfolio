"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

/**
 * Full-viewport ambient champagne-gold datum mesh & slow-drifting architectural motes.
 * Pauses cleanly when tab is hidden or under `prefers-reduced-motion`.
 */
export function AmbientGoldStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    const context = ctx;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let disposed = false;
    const pointer = { nx: 0, ny: 0 };

    const motes: AmbientMote[] = Array.from({ length: 24 }, (_, idx) => ({
      x: (idx * 0.6180339887) % 1,
      y: ((idx * 0.3819660113) % 1),
      vx: ((idx % 5) - 2) * 0.000045,
      vy: -0.00006 - (idx % 4) * 0.00002,
      size: idx % 3 === 0 ? 1.5 : 1.0,
      alpha: 0.14 + (idx % 4) * 0.055,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (disposed || document.hidden) {
        rafId = 0;
        return;
      }

      context.clearRect(0, 0, width, height);

      const scrollMax = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = window.scrollY / scrollMax;

      // Subtle receding architectural horizon vanishing lines (subtlety capped)
      const horizonY = height * (0.46 - scrollRatio * 0.12) + pointer.ny * 14;
      const originX = width * 0.5 + pointer.nx * 24;

      context.save();
      context.strokeStyle = "rgba(229, 200, 120, 0.045)";
      context.lineWidth = 1;

      for (let i = -4; i <= 4; i++) {
        context.beginPath();
        context.moveTo(originX, horizonY);
        context.lineTo(originX + i * (width * 0.24), height + 40);
        context.stroke();
      }

      // Horizontal perspective altitude rings
      [0.14, 0.32, 0.56, 0.84].forEach((t) => {
        const ry = horizonY + (height - horizonY) * (t * t);
        context.beginPath();
        context.moveTo(0, ry);
        context.lineTo(width, ry);
        context.stroke();
      });

      // Slowly ascending champagne-gold architectural motes
      for (const mote of motes) {
        mote.x = (mote.x + mote.vx + 1) % 1;
        mote.y = (mote.y + mote.vy + 1) % 1;
        const px = mote.x * width + pointer.nx * 10;
        const py = mote.y * height;

        context.fillStyle = `rgba(229, 200, 120, ${mote.alpha})`;
        context.fillRect(px, py, mote.size, mote.size);
      }

      context.restore();
      rafId = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || width === 0 || height === 0) return;
      pointer.nx = e.clientX / width - 0.5;
      pointer.ny = e.clientY / height - 0.5;
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && rafId === 0 && !disposed) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(draw);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      disposed = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none"
    />
  );
}
