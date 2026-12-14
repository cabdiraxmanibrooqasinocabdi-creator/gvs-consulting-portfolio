"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

interface DotMatrixWordmarkProps {
  text?: string;
  className?: string;
}

/**
 * Interactive canvas dot-matrix wordmark set on Deep Forest Green (`#123828`)
 * with crisp Light Mint (`#E4EFE9` -> `#98D4B4`) pointer repulsion.
 */
export function DotMatrixWordmark({
  text = "GVS CONSULTING",
  className = "",
}: DotMatrixWordmarkProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    interface Particle {
      ox: number;
      oy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseAlpha: number;
    }

    let particles: Particle[] = [];
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let width = 0;
    let height = 0;
    const interactive = Boolean(isDesktopFinePointer && !prefersReducedMotion);

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(96, Math.round(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const fontSize = Math.max(34, Math.min(width * 0.088, 128));
      offCtx.fillStyle = "#ffffff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.font = `700 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      offCtx.fillText(text, width / 2, height / 2);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 5 : 6;
      const nextParticles: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4 + 3;
          const alpha = imageData[idx] ?? 0;
          if (alpha > 110) {
            nextParticles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              baseAlpha: 0.34 + (alpha / 255) * 0.62,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.fillStyle = `rgba(228, 239, 233, ${p.baseAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.45, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const radiusSq = 95 * 95;

      for (const p of particles) {
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const distSq = dx * dx + dy * dy;

        if (interactive && distSq < radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 95) * 5.2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx += (p.ox - p.x) * 0.09;
        p.vy += (p.oy - p.y) * 0.09;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.min(1, (Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy)) / 18);
        const r = Math.round(228 - disp * 76);
        const g = Math.round(239 - disp * 27);
        const b = Math.round(233 - disp * 53);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.baseAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.45 + disp * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      if (interactive) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    buildParticles();
    drawStatic();

    if (interactive) {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
    };

    const handleLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const handleResize = () => {
      buildParticles();
      if (!interactive) drawStatic();
    };

    if (interactive) {
      canvas.addEventListener("pointermove", handleMove);
      canvas.addEventListener("pointerleave", handleLeave);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (interactive) {
        canvas.removeEventListener("pointermove", handleMove);
        canvas.removeEventListener("pointerleave", handleLeave);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [text, isDesktopFinePointer, prefersReducedMotion]);

  return (
    <div dir="ltr" className={`relative w-full ${className}`}>
      <span className="sr-only">{text}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-[96px] w-full sm:h-[132px] lg:h-[164px]"
      />
    </div>
  );
}
