"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { RotateCw } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import {
  canUseWebGL,
  createArchitecturalStudioEnvironment,
  createChamferedBlock,
} from "@/lib/threeStudio";

export type PracticeVariant = "A" | "B" | "C" | "D";

interface RegisteredSlot {
  canvas: HTMLCanvasElement;
  container: HTMLDivElement;
  visible: boolean;
  hovered: boolean;
  hoverYaw: number;
  stepYaw: number;
  currentYaw: number;
  idleTime: number;
  dirty: boolean;
}

interface PracticeSceneEntry {
  scene: THREE.Scene;
  pivot: THREE.Group;
  camera: THREE.PerspectiveCamera;
  baseYaw: number;
}

interface Practice3DContextValue {
  webglSupported: boolean;
  register: (
    variant: PracticeVariant,
    canvas: HTMLCanvasElement,
    container: HTMLDivElement
  ) => () => void;
  setHover: (variant: PracticeVariant, active: boolean, normX?: number) => void;
  rotateStep: (variant: PracticeVariant) => void;
}

const Practice3DContext = createContext<Practice3DContextValue | null>(null);

function shortestAngleDelta(from: number, to: number): number {
  const diff = to - from;
  return Math.atan2(Math.sin(diff), Math.cos(diff));
}

function buildPracticeScene(
  variant: PracticeVariant,
  envTexture: THREE.Texture,
  geometries: THREE.BufferGeometry[],
  materials: THREE.Material[]
): PracticeSceneEntry {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 260 / 150, 0.1, 30);
  camera.position.set(0, 0.42, 4.35);
  camera.lookAt(0, 0, 0);

  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  const key = new THREE.DirectionalLight(0xfffaf0, 2.1);
  key.position.set(3.2, 4.4, 3.8);
  const rim = new THREE.DirectionalLight(0xd8e0ec, 0.9);
  rim.position.set(-3.4, 1.4, -2.5);
  scene.add(ambient, key, rim);

  const obsidian = new THREE.MeshStandardMaterial({
    color: 0x17191e,
    metalness: 0.24,
    roughness: 0.32,
    envMap: envTexture,
    envMapIntensity: 0.95,
  });
  const steel = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setRGB(0.65, 0.67, 0.7, THREE.LinearSRGBColorSpace),
    metalness: 1.0,
    roughness: 0.19,
    envMap: envTexture,
    envMapIntensity: 1.15,
  });
  materials.push(obsidian, steel);

  const pivot = new THREE.Group();
  let baseYaw = -0.45;

  if (variant === "A") {
    // Expansion Strategy: 4 ascending chamfered monolith steps
    const heights = [0.58, 0.94, 1.32, 1.72];
    heights.forEach((h, i) => {
      const g = createChamferedBlock(0.36, h, 0.46, 0.025);
      geometries.push(g);
      const m = new THREE.Mesh(g, i === 3 ? steel : obsidian);
      m.position.set(-0.72 + i * 0.48, -0.82 + h * 0.5, 0);
      pivot.add(m);
    });
    baseYaw = -0.48;
  } else if (variant === "B") {
    // Systems & Operations: 3 orthogonal steel rings around chamfered obsidian core
    const coreGeo = createChamferedBlock(0.64, 0.64, 0.64, 0.04);
    const ringGeo = new THREE.TorusGeometry(0.95, 0.026, 14, 64);
    geometries.push(coreGeo, ringGeo);
    const core = new THREE.Mesh(coreGeo, obsidian);
    pivot.add(core);
    const r1 = new THREE.Mesh(ringGeo, steel);
    const r2 = new THREE.Mesh(ringGeo, steel);
    r2.rotation.y = Math.PI * 0.5;
    const r3 = new THREE.Mesh(ringGeo, steel);
    r3.rotation.x = Math.PI * 0.5;
    pivot.add(r1, r2, r3);
    baseYaw = 0.55;
  } else if (variant === "C") {
    // Business Problem Solving: offset split blocks aligned by steel diagnostic axis
    const blockGeo = createChamferedBlock(0.68, 0.72, 0.68, 0.032);
    const axisGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.2, 24);
    const collarGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 24);
    geometries.push(blockGeo, axisGeo, collarGeo);

    const left = new THREE.Mesh(blockGeo, obsidian);
    left.position.set(-0.56, -0.18, 0);
    const right = new THREE.Mesh(blockGeo, obsidian);
    right.position.set(0.56, 0.18, 0);
    const axis = new THREE.Mesh(axisGeo, steel);
    axis.rotation.z = Math.PI * 0.42;
    const collar = new THREE.Mesh(collarGeo, steel);
    collar.rotation.z = Math.PI * 0.42;
    pivot.add(left, right, axis, collar);
    baseYaw = -0.32;
  } else {
    // Private Client Stewardship: balanced steel cantilever over honed obsidian fulcrum
    const plinthGeo = createChamferedBlock(0.58, 0.72, 0.58, 0.03);
    const beamGeo = createChamferedBlock(2.15, 0.16, 0.44, 0.025);
    const capGeo = createChamferedBlock(0.32, 0.32, 0.32, 0.025);
    geometries.push(plinthGeo, beamGeo, capGeo);

    const plinth = new THREE.Mesh(plinthGeo, obsidian);
    plinth.position.set(0, -0.34, 0);
    const beam = new THREE.Mesh(beamGeo, steel);
    beam.position.set(0.08, 0.12, 0);
    const capLeft = new THREE.Mesh(capGeo, obsidian);
    capLeft.position.set(-0.78, 0.36, 0);
    const capRight = new THREE.Mesh(capGeo, steel);
    capRight.position.set(0.86, 0.36, 0);
    pivot.add(plinth, beam, capLeft, capRight);
    baseYaw = 0.42;
  }

  pivot.rotation.y = baseYaw;
  pivot.rotation.x = 0.14;
  scene.add(pivot);

  return { scene, pivot, camera, baseYaw };
}

function PracticeSvgFallback({ variant }: { variant: PracticeVariant }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      aria-hidden="true"
      className="h-16 w-auto text-forest/70"
    >
      {variant === "A" && (
        <>
          <rect x="20" y="44" width="16" height="18" stroke="currentColor" strokeWidth="1.2" />
          <rect x="42" y="34" width="16" height="28" stroke="currentColor" strokeWidth="1.2" />
          <rect x="64" y="22" width="16" height="40" stroke="currentColor" strokeWidth="1.2" />
          <rect x="86" y="10" width="16" height="52" fill="currentColor" />
        </>
      )}
      {variant === "B" && (
        <>
          <circle cx="60" cy="36" r="24" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="60" cy="36" rx="24" ry="9" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="60" cy="36" rx="9" ry="24" stroke="currentColor" strokeWidth="1" />
          <rect x="52" y="28" width="16" height="16" fill="currentColor" />
        </>
      )}
      {variant === "C" && (
        <>
          <rect x="24" y="24" width="24" height="28" stroke="currentColor" strokeWidth="1.2" />
          <rect x="72" y="18" width="24" height="28" stroke="currentColor" strokeWidth="1.2" />
          <line x1="16" y1="48" x2="104" y2="22" stroke="currentColor" strokeWidth="2.2" />
        </>
      )}
      {variant === "D" && (
        <>
          <rect x="48" y="36" width="24" height="24" stroke="currentColor" strokeWidth="1.2" />
          <rect x="18" y="28" width="84" height="8" fill="currentColor" />
          <rect x="22" y="16" width="14" height="12" stroke="currentColor" strokeWidth="1.2" />
          <rect x="82" y="16" width="14" height="12" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/**
 * Single shared offscreen WebGLRenderer feeding all 4 Practice A-D 2D canvases,
 * pausing automatically at 0 FPS once all cards settle (MengTo/Skills: 3d-feature-objects).
 */
export function Practice3DProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [webglSupported, setWebglSupported] = useState(true);
  const slotsRef = useRef<Map<PracticeVariant, RegisteredSlot>>(new Map());
  const scheduleRef = useRef<() => void>(() => {});
  const drawSingleRef = useRef<(variant: PracticeVariant) => void>(() => {});

  useEffect(() => {
    if (!canUseWebGL()) {
      setWebglSupported(false);
      return;
    }

    const offscreen = document.createElement("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 320;
    const height = 160;
    offscreen.width = Math.round(width * dpr);
    offscreen.height = Math.round(height * dpr);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: offscreen,
        antialias: true,
        alpha: true,
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const envTarget = createArchitecturalStudioEnvironment(renderer);
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const scenes: Record<PracticeVariant, PracticeSceneEntry> = {
      A: buildPracticeScene("A", envTarget.texture, geometries, materials),
      B: buildPracticeScene("B", envTarget.texture, geometries, materials),
      C: buildPracticeScene("C", envTarget.texture, geometries, materials),
      D: buildPracticeScene("D", envTarget.texture, geometries, materials),
    };

    const drawToSlot = (variant: PracticeVariant, slot: RegisteredSlot) => {
      const entry = scenes[variant];
      entry.pivot.rotation.y = entry.baseYaw + slot.currentYaw;
      renderer.render(entry.scene, entry.camera);

      const ctx2d = slot.canvas.getContext("2d");
      if (!ctx2d) return;
      ctx2d.clearRect(0, 0, slot.canvas.width, slot.canvas.height);
      ctx2d.drawImage(offscreen, 0, 0, slot.canvas.width, slot.canvas.height);
      slot.dirty = false;
    };

    drawSingleRef.current = (variant: PracticeVariant) => {
      const slot = slotsRef.current.get(variant);
      if (!slot) return;
      drawToSlot(variant, slot);
    };

    let rafId = 0;
    let lastTime = performance.now();
    let disposed = false;

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || document.hidden) return;
      const dt = Math.min(Math.max((now - lastTime) * 0.001, 0.001), 1 / 30);
      lastTime = now;

      let keepRunning = false;

      slotsRef.current.forEach((slot, variant) => {
        if (!slot.visible) return;
        const entry = scenes[variant];

        if (prefersReducedMotion) {
          const target = slot.stepYaw;
          if (Math.abs(shortestAngleDelta(slot.currentYaw, target)) > 0.001) {
            slot.currentYaw = target;
            slot.dirty = true;
          }
        } else {
          if (slot.hovered) {
            slot.idleTime += dt;
            keepRunning = true;
          } else {
            slot.idleTime = 0;
          }
          const target =
            slot.stepYaw + (slot.hovered ? slot.hoverYaw + slot.idleTime * 0.55 : 0);
          const delta = shortestAngleDelta(slot.currentYaw, target);
          if (Math.abs(delta) > 0.002) {
            const ease = 1 - Math.exp(-9.5 * dt);
            slot.currentYaw += delta * ease;
            slot.dirty = true;
            keepRunning = true;
          } else if (slot.dirty) {
            slot.currentYaw = target;
          }
          void entry;
        }

        if (slot.dirty) {
          drawToSlot(variant, slot);
        }
      });

      if (keepRunning && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    scheduleRef.current = () => {
      if (disposed || document.hidden) return;
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initial render for already-registered slots
    slotsRef.current.forEach((slot, variant) => {
      slot.dirty = true;
      drawToSlot(variant, slot);
    });

    const onVis = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden) {
        scheduleRef.current();
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", onVis);
      if (rafId) window.cancelAnimationFrame(rafId);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  const register = useCallback(
    (
      variant: PracticeVariant,
      canvas: HTMLCanvasElement,
      container: HTMLDivElement
    ) => {
      const slot: RegisteredSlot = {
        canvas,
        container,
        visible: true,
        hovered: false,
        hoverYaw: 0,
        stepYaw: 0,
        currentYaw: 0,
        idleTime: 0,
        dirty: true,
      };
      slotsRef.current.set(variant, slot);

      const syncSize = () => {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(200, Math.round(rect.width * dpr));
        const h = Math.max(100, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        slot.dirty = true;
        drawSingleRef.current(variant);
      };
      syncSize();

      let ro: ResizeObserver | undefined;
      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(syncSize);
        ro.observe(container);
      }

      let io: IntersectionObserver | undefined;
      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            slot.visible = Boolean(entry?.isIntersecting);
            if (slot.visible) {
              slot.dirty = true;
              scheduleRef.current();
            }
          },
          { threshold: 0.05 }
        );
        io.observe(container);
      }

      scheduleRef.current();

      return () => {
        ro?.disconnect();
        io?.disconnect();
        slotsRef.current.delete(variant);
      };
    },
    []
  );

  const setHover = useCallback(
    (variant: PracticeVariant, active: boolean, normX = 0) => {
      const slot = slotsRef.current.get(variant);
      if (!slot) return;
      slot.hovered = active;
      slot.hoverYaw = active ? normX * 0.65 : 0;
      slot.dirty = true;
      scheduleRef.current();
    },
    []
  );

  const rotateStep = useCallback((variant: PracticeVariant) => {
    const slot = slotsRef.current.get(variant);
    if (!slot) return;
    slot.stepYaw += Math.PI * 0.5;
    slot.dirty = true;
    scheduleRef.current();
  }, []);

  return (
    <Practice3DContext.Provider
      value={{ webglSupported, register, setHover, rotateStep }}
    >
      {children}
    </Practice3DContext.Provider>
  );
}

interface Practice3DViewportProps {
  variant: PracticeVariant;
  code: string;
}

export function Practice3DViewport({ variant, code }: Practice3DViewportProps) {
  const ctx = useContext(Practice3DContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ctx || !canvasRef.current || !containerRef.current) return;
    return ctx.register(variant, canvasRef.current, containerRef.current);
  }, [ctx, variant]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!ctx || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ctx.setHover(variant, true, normX);
  };

  const handlePointerLeave = () => {
    ctx?.setHover(variant, false, 0);
  };

  return (
    <div className="mb-6 border border-hairline bg-canvas/85">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex h-[136px] w-full items-center justify-center overflow-hidden sm:h-[150px]"
      >
        {ctx?.webglSupported ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="block h-full w-full"
          />
        ) : (
          <PracticeSvgFallback variant={variant} />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-hairline px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-sage">
        <span>
          MODEL {variant} · {code}
        </span>
        <button
          type="button"
          onClick={() => ctx?.rotateStep(variant)}
          aria-label={`Rotate Practice ${variant} 3D model 90 degrees`}
          className="inline-flex min-h-[28px] items-center gap-1 border border-hairline bg-pure px-2 text-[9px] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-canvas"
        >
          <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
          <span>90°</span>
        </button>
      </div>
    </div>
  );
}
