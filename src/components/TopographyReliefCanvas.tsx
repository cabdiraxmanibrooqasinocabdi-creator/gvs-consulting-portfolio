"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";

interface ContourSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  mx: number;
  my: number;
  isIndex: boolean;
}

interface PulseWave {
  x: number;
  y: number;
  startTime: number;
}

const GRID_COLS = 96;
const GRID_ROWS = 36;
const CONTOUR_LEVELS = 13;
const PULSE_DURATION_MS = 1400;

function sampleField(u: number, v: number): number {
  const ridge1 = Math.exp(-(((u - 0.28) / 0.28) ** 2 + ((v - 0.52) / 0.42) ** 2)) * 1.05;
  const ridge2 = Math.exp(-(((u - 0.72) / 0.26) ** 2 + ((v - 0.44) / 0.38) ** 2)) * 0.96;
  const bridge = Math.exp(-(((u - 0.5) / 0.22) ** 2 + ((v - 0.56) / 0.25) ** 2)) * 0.42;
  const harmonic = 0.08 * Math.sin(u * Math.PI * 3.4) * Math.cos(v * Math.PI * 2.2);
  const cross = -0.18 * Math.exp(-(((u - 0.52) / 0.14) ** 2 + ((v - 0.18) / 0.26) ** 2));
  return ridge1 + ridge2 + bridge + harmonic + cross;
}

function buildContours(width: number, height: number): ContourSegment[] {
  const field = new Float32Array((GRID_COLS + 1) * (GRID_ROWS + 1));
  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let r = 0; r <= GRID_ROWS; r++) {
    const v = r / GRID_ROWS;
    for (let c = 0; c <= GRID_COLS; c++) {
      const u = c / GRID_COLS;
      const val = sampleField(u, v);
      field[r * (GRID_COLS + 1) + c] = val;
      if (val < minVal) minVal = val;
      if (val > maxVal) maxVal = val;
    }
  }

  const dx = width / GRID_COLS;
  const dy = height / GRID_ROWS;
  const segments: ContourSegment[] = [];

  const interp = (a: number, b: number, level: number) => {
    const denom = b - a;
    if (Math.abs(denom) < 1e-6) return 0.5;
    return Math.min(1, Math.max(0, (level - a) / denom));
  };

  for (let li = 1; li <= CONTOUR_LEVELS; li++) {
    const level = minVal + (li / (CONTOUR_LEVELS + 1)) * (maxVal - minVal);
    const isIndex = li % 4 === 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const v0 = field[r * (GRID_COLS + 1) + c]!;
        const v1 = field[r * (GRID_COLS + 1) + c + 1]!;
        const v2 = field[(r + 1) * (GRID_COLS + 1) + c + 1]!;
        const v3 = field[(r + 1) * (GRID_COLS + 1) + c]!;

        const code =
          (v0 >= level ? 8 : 0) |
          (v1 >= level ? 4 : 0) |
          (v2 >= level ? 2 : 0) |
          (v3 >= level ? 1 : 0);

        if (code === 0 || code === 15) continue;

        const x = c * dx;
        const y = r * dy;
        const top = { x: x + interp(v0, v1, level) * dx, y };
        const right = { x: x + dx, y: y + interp(v1, v2, level) * dy };
        const bottom = { x: x + interp(v3, v2, level) * dx, y: y + dy };
        const left = { x, y: y + interp(v0, v3, level) * dy };

        const pushSeg = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
          segments.push({
            x1: p1.x,
            y1: p1.y,
            x2: p2.x,
            y2: p2.y,
            mx: (p1.x + p2.x) * 0.5,
            my: (p1.y + p2.y) * 0.5,
            isIndex,
          });
        };

        switch (code) {
          case 1:
          case 14:
            pushSeg(left, bottom);
            break;
          case 2:
          case 13:
            pushSeg(bottom, right);
            break;
          case 3:
          case 12:
            pushSeg(left, right);
            break;
          case 4:
          case 11:
            pushSeg(top, right);
            break;
          case 5:
            pushSeg(left, top);
            pushSeg(bottom, right);
            break;
          case 6:
          case 9:
            pushSeg(top, bottom);
            break;
          case 7:
          case 8:
            pushSeg(left, top);
            break;
          case 10:
            pushSeg(top, right);
            pushSeg(left, bottom);
            break;
          default:
            break;
        }
      }
    }
  }

  return segments;
}

/**
 * Monochrome interactive elevation-contour relief field
 * (MengTo/Skills: 3d/interactive-topography, codex/optimize-web-animations).
 * Caches base isolines offscreen so idle cost is 0 FPS, brightens near the pointer,
 * and emits a 1.4s radial seismic contour pulse on click or mobile tap.
 */
export function TopographyReliefCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cacheCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const segmentsRef = useRef<ContourSegment[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const pulseRef = useRef<PulseWave | null>(null);
  const rafRef = useRef<number>(0);
  const inViewRef = useRef<boolean>(false);
  const [animActive, setAnimActive] = useState(false);

  const drawFrameRef = useRef<(now: number) => void>(() => {});

  drawFrameRef.current = (now: number) => {
    rafRef.current = 0;
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
      return;
    }
    const canvas = canvasRef.current;
    const cache = cacheCanvasRef.current;
    if (!canvas || !cache) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    if (width <= 0 || height <= 0) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(cache, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const segments = segmentsRef.current;
    const pointer = pointerRef.current;

    if (pointer.active && !prefersReducedMotion) {
      const radius = 140;
      const rSq = radius * radius;
      ctx.lineCap = "round";
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i]!;
        const dx = s.mx - pointer.x;
        const dy = s.my - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > rSq) continue;
        const strength = 1 - Math.sqrt(distSq) / radius;
        const alpha = (s.isIndex ? 0.56 : 0.34) * strength;
        ctx.strokeStyle = `rgba(246, 246, 244, ${alpha.toFixed(3)})`;
        ctx.lineWidth = s.isIndex ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }
    }

    const pulse = pulseRef.current;
    if (pulse && !prefersReducedMotion) {
      const elapsed = now - pulse.startTime;
      const t = elapsed / PULSE_DURATION_MS;
      if (t >= 1) {
        pulseRef.current = null;
        setAnimActive(false);
        return;
      }

      const maxRadius = Math.hypot(width, height) * 0.72;
      const waveRadius = t * maxRadius;
      const bandWidth = 54;
      const fade = 1 - t;

      ctx.lineCap = "round";
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i]!;
        const dist = Math.hypot(s.mx - pulse.x, s.my - pulse.y);
        const delta = Math.abs(dist - waveRadius);
        if (delta > bandWidth) continue;
        const strength = (1 - delta / bandWidth) * fade;
        const alpha = (s.isIndex ? 0.7 : 0.45) * strength;
        ctx.strokeStyle = `rgba(246, 246, 244, ${alpha.toFixed(3)})`;
        ctx.lineWidth = s.isIndex ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }

      // Two fine concentric wavefront rings
      ctx.strokeStyle = `rgba(246, 246, 244, ${(0.36 * fade).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, waveRadius, 0, Math.PI * 2);
      ctx.stroke();

      if (waveRadius > 26) {
        ctx.strokeStyle = `rgba(246, 246, 244, ${(0.18 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, waveRadius - 24, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (inViewRef.current) {
        rafRef.current = window.requestAnimationFrame((ts) =>
          drawFrameRef.current(ts)
        );
      }
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const rebuild = () => {
      if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
        return;
      }
      const rect = root.getBoundingClientRect();
      const width = Math.max(240, Math.round(rect.width));
      const height = Math.max(150, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const segments = buildContours(width, height);
      segmentsRef.current = segments;

      const cache = document.createElement("canvas");
      cache.width = canvas.width;
      cache.height = canvas.height;
      const cacheCtx = cache.getContext("2d");
      if (!cacheCtx) return;

      cacheCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Minor isolines
      cacheCtx.strokeStyle = "rgba(246, 246, 244, 0.11)";
      cacheCtx.lineWidth = 0.65;
      cacheCtx.beginPath();
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i]!;
        if (s.isIndex) continue;
        cacheCtx.moveTo(s.x1, s.y1);
        cacheCtx.lineTo(s.x2, s.y2);
      }
      cacheCtx.stroke();

      // Index isolines (every 4th level)
      cacheCtx.strokeStyle = "rgba(246, 246, 244, 0.24)";
      cacheCtx.lineWidth = 1.1;
      cacheCtx.beginPath();
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i]!;
        if (!s.isIndex) continue;
        cacheCtx.moveTo(s.x1, s.y1);
        cacheCtx.lineTo(s.x2, s.y2);
      }
      cacheCtx.stroke();

      cacheCanvasRef.current = cache;
      drawFrameRef.current(performance.now());
    };

    rebuild();

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(rebuild);
      resizeObserver.observe(root);
    }

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const visible = Boolean(entry?.isIntersecting);
          inViewRef.current = visible;
          if (!visible && rafRef.current) {
            window.cancelAnimationFrame(rafRef.current);
            rafRef.current = 0;
            pulseRef.current = null;
            setAnimActive(false);
          }
        },
        { threshold: 0.05 }
      );
      io.observe(root);
    } else {
      inViewRef.current = true;
    }

    return () => {
      resizeObserver?.disconnect();
      io?.disconnect();
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [prefersReducedMotion]);

  const scheduleSingleDraw = () => {
    if (rafRef.current || !inViewRef.current) return;
    rafRef.current = window.requestAnimationFrame((ts) =>
      drawFrameRef.current(ts)
    );
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
    scheduleSingleDraw();
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    scheduleSingleDraw();
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pulseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      startTime: performance.now(),
    };
    setAnimActive(true);
    inViewRef.current = true;
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame((ts) =>
        drawFrameRef.current(ts)
      );
    }
  };

  return (
    <div className="mt-10 border border-canvas/15 bg-ink/40">
      <div
        ref={rootRef}
        data-animation-active={animActive ? "true" : "false"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        className="relative h-[175px] w-full cursor-crosshair select-none overflow-hidden sm:h-[220px]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-canvas/15 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#D4D6D2]/85 sm:text-[10px]">
        <span>CONTOUR RELIEF · DUAL-PERSPECTIVE CONVERGENCE</span>
        <span>CLICK OR TAP SURFACE TO PULSE</span>
      </div>
    </div>
  );
}
