"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

interface SparkBurst {
  x: number;
  y: number;
  startedAt: number;
}

const BURST_DURATION_MS = 380;
const RAY_COUNT = 6;

/**
 * Fine-pointer click feedback firing crisp 1px champagne-gold drafting tick rays.
 * Bypasses cleanly on touch screens, jsdom without canvas, or reduced motion.
 */
export function GoldSparkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isDesktopFinePointer || prefersReducedMotion) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    const context = ctx;
    const bursts: SparkBurst[] = [];
    let rafId = 0;
    let disposed = false;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      if (disposed) return;

      context.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]!;
        const age = now - b.startedAt;
        if (age >= BURST_DURATION_MS) {
          bursts.splice(i, 1);
          continue;
        }

        const t = age / BURST_DURATION_MS;
        const eased = 1 - Math.pow(1 - t, 3);
        const innerR = 4 + eased * 12;
        const outerR = innerR + (1 - t) * 11;
        const alpha = (1 - t) * 0.85;

        context.strokeStyle = `rgba(229, 200, 120, ${alpha})`;
        context.lineWidth = 1.1;

        for (let r = 0; r < RAY_COUNT; r++) {
          const angle = (Math.PI * 2 * r) / RAY_COUNT;
          context.beginPath();
          context.moveTo(
            b.x + Math.cos(angle) * innerR,
            b.y + Math.sin(angle) * innerR
          );
          context.lineTo(
            b.x + Math.cos(angle) * outerR,
            b.y + Math.sin(angle) * outerR
          );
          context.stroke();
        }
      }

      if (bursts.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      bursts.push({
        x: event.clientX,
        y: event.clientY,
        startedAt: performance.now(),
      });
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      disposed = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isDesktopFinePointer, prefersReducedMotion]);

  if (!isDesktopFinePointer || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] select-none"
    />
  );
}
