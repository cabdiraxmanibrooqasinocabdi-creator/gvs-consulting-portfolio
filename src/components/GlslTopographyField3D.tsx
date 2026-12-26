"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { canUseWebGL } from "@/lib/threeStudio";

interface GlslTopographyField3DProps {
  /** 0..1 normalized progress through the 5 GVS Approach stages */
  stageProgress: number;
  activeStageNumber: string;
  activeStageName: string;
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uStage;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform vec2 uPulseOrigin;
  uniform float uPulseTime;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying vec2 vUv;

  float ridgeWave(vec2 p, float t, float stage) {
    // Broad dual-perspective peaks evolving smoothly across stages 0..1
    float peakLeft = exp(-dot(p - vec2(-0.78 + stage * 0.24, 0.12 - stage * 0.18), p - vec2(-0.78 + stage * 0.24, 0.12 - stage * 0.18)) * 1.45);
    float peakRight = exp(-dot(p - vec2(0.82 - stage * 0.22, -0.14 + stage * 0.16), p - vec2(0.82 - stage * 0.22, -0.14 + stage * 0.16)) * 1.35);
    float convergence = exp(-dot(p - vec2(0.0, 0.0), p - vec2(0.0, 0.0)) * (1.8 - stage * 0.6)) * (0.28 + stage * 0.52);

    float flow1 = sin(p.x * 2.15 + t * 0.42 + cos(p.y * 1.8 - t * 0.28)) * 0.16;
    float flow2 = cos(p.x * 3.8 - p.y * 2.6 + t * 0.34) * (0.06 + stage * 0.05);
    float lattice = sin(p.x * 6.4 + stage * 3.14159) * cos(p.y * 5.2) * (0.02 + stage * 0.035);

    return peakLeft * 0.62 + peakRight * 0.58 + convergence + flow1 + flow2 + lattice;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec2 planeCoord = pos.xy;

    float h = ridgeWave(planeCoord, uTime, uStage);

    // Subtle pointer attraction lens
    float ptrDist = length(uv - uPointer);
    h += exp(-ptrDist * ptrDist * 18.0) * 0.18 * uPointerActive;

    // Expanding circular seismic pulse on click or mobile tap
    if (uPulseTime >= 0.0 && uPulseTime < 1.6) {
      float waveRadius = uPulseTime * 0.92;
      float d = length(uv - uPulseOrigin);
      float ring = exp(-pow((d - waveRadius) * 14.0, 2.0));
      float decay = max(0.0, 1.0 - uPulseTime / 1.6);
      h += sin((d - waveRadius) * 34.0) * ring * 0.14 * decay;
    }

    pos.z += h * 0.68;
    vElevation = h;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uStage;
  uniform float uPulseTime;
  uniform vec2 uPulseOrigin;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    // Analytical screen-space surface normal for silk-stone shading
    vec3 dx = dFdx(vWorldPos);
    vec3 dy = dFdy(vWorldPos);
    vec3 normal = normalize(cross(dx, dy));

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 keyLight = normalize(vec3(0.55, 0.78, 0.65));
    vec3 rimLight = normalize(vec3(-0.68, 0.32, -0.55));

    float diff = max(dot(normal, keyLight), 0.0);
    float rim = max(dot(normal, rimLight), 0.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.1);

    // Anti-aliased procedural elevation isoline contours using fwidth
    float minorCoord = vElevation * 15.0;
    float minorLine = 1.0 - smoothstep(0.0, max(fwidth(minorCoord) * 1.35, 0.025), abs(fract(minorCoord - 0.5) - 0.5));

    float majorCoord = vElevation * 3.75;
    float majorLine = 1.0 - smoothstep(0.0, max(fwidth(majorCoord) * 1.45, 0.025), abs(fract(majorCoord - 0.5) - 0.5));

    // Delicate architectural coordinate grid along surface UVs
    vec2 gridUv = vUv * vec2(20.0, 12.0);
    vec2 gridDeriv = max(fwidth(gridUv), vec2(0.002));
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / gridDeriv;
    float gridLine = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

    // Monochrome obsidian silk-stone base + luminous alabaster isolines
    vec3 obsidian = vec3(0.051, 0.055, 0.063);
    vec3 graphite = vec3(0.145, 0.152, 0.168);
    vec3 ivory = vec3(0.955, 0.953, 0.942);

    vec3 col = mix(obsidian, graphite, diff * 0.72 + rim * 0.25 + clamp(vElevation * 0.32, 0.0, 0.35));
    col += ivory * fresnel * (0.16 + uStage * 0.08);

    // Layer crisp topographic contours & faint coordinate mesh
    col = mix(col, ivory, minorLine * 0.19);
    col = mix(col, ivory, majorLine * 0.56);
    col = mix(col, ivory, gridLine * 0.045);

    // Highlight expanding pulse ring crest
    if (uPulseTime >= 0.0 && uPulseTime < 1.6) {
      float waveRadius = uPulseTime * 0.92;
      float d = length(vUv - uPulseOrigin);
      float glow = exp(-pow((d - waveRadius) * 16.0, 2.0)) * max(0.0, 1.0 - uPulseTime / 1.6);
      col += ivory * glow * 0.38;
    }

    // Soft radial vignette fading edges cleanly into the obsidian background
    vec2 edge = smoothstep(vec2(0.0), vec2(0.14), vUv) * smoothstep(vec2(1.0), vec2(0.86), vUv);
    float vignette = edge.x * edge.y;
    col = mix(obsidian, col, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function GlslFallbackSvg() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      aria-hidden="true"
      className="h-full w-full text-canvas/35"
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M 20 ${195 - i * 18} Q 125 ${130 - i * 16}, 210 ${158 - i * 12} T 400 ${178 - i * 16}`}
          stroke="currentColor"
          strokeWidth={i % 3 === 0 ? "1.1" : "0.6"}
          opacity={i % 3 === 0 ? "0.7" : "0.35"}
        />
      ))}
    </svg>
  );
}

/**
 * Custom GLSL Three.js 3D Silk-Stone Topographic Relief & Fresnel Light Field
 * (inspired by 21st.dev GLSLHills + Prism Satin Dunes + Wave Background).
 * Continuously morphs harmonic elevation and camera tilt from 01 UNDERSTAND
 * through 05 EVALUATE & DEVELOP, supports interactive tap/click seismic ripples,
 * and pauses at 0 FPS when offscreen.
 */
export function GlslTopographyField3D({
  stageProgress,
  activeStageNumber,
  activeStageName,
  className = "",
}: GlslTopographyField3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [animActive, setAnimActive] = useState(false);

  const stageTargetRef = useRef(stageProgress);
  const pointerTargetRef = useRef({ x: 0.5, y: 0.5, active: 0 });
  const pulseRef = useRef<{ x: number; y: number; start: number } | null>(null);
  const redrawOnceRef = useRef<() => void>(() => {});

  useEffect(() => {
    stageTargetRef.current = Math.min(1, Math.max(0, stageProgress));
    if (prefersReducedMotion) {
      redrawOnceRef.current();
    }
  }, [stageProgress, prefersReducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    if (!canUseWebGL()) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setClearColor(0x0d0e10, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.5, 0.1, 40);
    camera.position.set(0, -2.55, 2.25);
    camera.lookAt(0, 0.05, 0.12);

    const geometry = new THREE.PlaneGeometry(4.4, 2.8, 144, 90);
    const uniforms = {
      uTime: { value: 0 },
      uStage: { value: stageTargetRef.current },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uPointerActive: { value: 0 },
      uPulseOrigin: { value: new THREE.Vector2(0.5, 0.5) },
      uPulseTime: { value: -1 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.18;
    scene.add(mesh);

    const resize = () => {
      const rect = root.getBoundingClientRect();
      const width = Math.max(200, Math.round(rect.width));
      const height = Math.max(180, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    let rafId = 0;
    let inView = false;
    let disposed = false;
    let elapsed = 0;
    let lastNow = performance.now();
    let smoothStage = stageTargetRef.current;
    let smoothPointerActive = 0;

    const renderStep = (dt: number, now: number) => {
      const ease = prefersReducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
      smoothStage += (stageTargetRef.current - smoothStage) * ease;
      smoothPointerActive += (pointerTargetRef.current.active - smoothPointerActive) * ease;

      uniforms.uStage.value = smoothStage;
      uniforms.uPointer.value.lerp(
        new THREE.Vector2(pointerTargetRef.current.x, pointerTargetRef.current.y),
        ease
      );
      uniforms.uPointerActive.value = smoothPointerActive;

      if (!prefersReducedMotion) {
        elapsed += dt;
        uniforms.uTime.value = elapsed;
      }

      const pulse = pulseRef.current;
      if (pulse && !prefersReducedMotion) {
        const pt = (now - pulse.start) * 0.001;
        if (pt >= 1.6) {
          pulseRef.current = null;
          uniforms.uPulseTime.value = -1;
        } else {
          uniforms.uPulseOrigin.value.set(pulse.x, pulse.y);
          uniforms.uPulseTime.value = pt;
        }
      }

      // Subtle architectural camera shift tracking the 5 stages
      camera.position.x = (smoothStage - 0.5) * 0.65 + (uniforms.uPointer.value.x - 0.5) * 0.28 * smoothPointerActive;
      camera.position.y = -2.55 + smoothStage * 0.25;
      camera.position.z = 2.28 - smoothStage * 0.16;
      camera.lookAt(0, 0.04, 0.14);

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || !inView || document.hidden || prefersReducedMotion) {
        setAnimActive(false);
        return;
      }
      const dt = Math.min(Math.max((now - lastNow) * 0.001, 0.001), 1 / 30);
      lastNow = now;
      renderStep(dt, now);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (disposed || !inView || document.hidden || prefersReducedMotion) return;
      if (!rafId) {
        lastNow = performance.now();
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

    redrawOnceRef.current = () => {
      if (disposed) return;
      renderStep(1 / 60, performance.now());
    };

    resize();
    renderStep(1 / 60, performance.now());

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        resize();
        renderStep(1 / 60, performance.now());
      });
      ro.observe(root);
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
      io.observe(root);
    }

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      ro?.disconnect();
      io?.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerTargetRef.current = {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / Math.max(1, rect.width))),
      y: 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / Math.max(1, rect.height))),
      active: 1,
    };
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current.active = 0;
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pulseRef.current = {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / Math.max(1, rect.width))),
      y: 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / Math.max(1, rect.height))),
      start: performance.now(),
    };
  };

  return (
    <div
      data-forest-surface="true"
      className={`relative overflow-hidden bg-forest text-canvas ${className}`}
    >
      {/* Top Analytical Stage Telemetry */}
      <div className="flex items-center justify-between border-b border-canvas/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D6D2]">
        <span>
          STAGE {activeStageNumber} / 05 — {activeStageName}
        </span>
        <span className="hidden opacity-75 sm:inline">GLSL RELIEF FIELD</span>
      </div>

      {/* Live Custom GLSL 3D Viewport */}
      <div
        ref={rootRef}
        data-cursor-label="RIPPLE"
        data-animation-active={animActive ? "true" : "false"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        style={{ touchAction: "pan-y" }}
        className="relative h-[220px] w-full cursor-crosshair select-none sm:h-[290px] lg:h-[360px]"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="block h-full w-full"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <GlslFallbackSvg />
          </div>
        )}
      </div>

      {/* Bottom Telemetry Rule */}
      <div className="flex items-center justify-between gap-2 border-t border-canvas/15 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#D4D6D2]/85 sm:text-[9.5px] sm:tracking-[0.18em]">
        <span className="truncate">ELEVATION MODEL</span>
        <span className="shrink-0 sm:hidden">TAP TO RIPPLE</span>
        <span className="hidden shrink-0 sm:inline">CLICK OR TAP TO RIPPLE</span>
      </div>
    </div>
  );
}
