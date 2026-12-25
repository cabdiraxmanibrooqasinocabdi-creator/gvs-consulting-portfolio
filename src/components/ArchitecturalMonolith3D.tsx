"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { DiagonalCornerGuides } from "@/components/ArchitecturalFrame";
import {
  canUseWebGL,
  createArchitecturalStudioEnvironment,
  createChamferedBlock,
} from "@/lib/threeStudio";

type ViewPresetId = "perspective" | "elevation" | "axonometric";

interface ViewPreset {
  id: ViewPresetId;
  code: string;
  label: string;
  yaw: number;
  pitch: number;
  camY: number;
  camZ: number;
}

const VIEW_PRESETS: readonly ViewPreset[] = [
  {
    id: "perspective",
    code: "01",
    label: "PERSPECTIVE",
    yaw: -0.42,
    pitch: 0.12,
    camY: 0.42,
    camZ: 5.05,
  },
  {
    id: "elevation",
    code: "02",
    label: "ELEVATION",
    yaw: 0.0,
    pitch: 0.02,
    camY: 0.15,
    camZ: 5.25,
  },
  {
    id: "axonometric",
    code: "03",
    label: "AXONOMETRIC",
    yaw: 0.68,
    pitch: 0.34,
    camY: 1.48,
    camZ: 4.95,
  },
] as const;

function MonolithWireframeFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center p-6"
    >
      <svg
        viewBox="0 0 280 260"
        fill="none"
        className="h-full max-h-[260px] w-full max-w-[280px] text-ink/75"
      >
        <rect x="64" y="96" width="38" height="106" stroke="currentColor" strokeWidth="1" />
        <rect x="108" y="64" width="38" height="138" stroke="currentColor" strokeWidth="1" />
        <rect x="152" y="42" width="38" height="160" stroke="currentColor" strokeWidth="1.2" />
        <rect x="196" y="84" width="38" height="118" stroke="currentColor" strokeWidth="1" />
        <circle cx="140" cy="126" r="78" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 4" />
        <ellipse cx="140" cy="126" rx="96" ry="30" transform="rotate(-18 140 126)" stroke="currentColor" strokeWidth="0.8" />
        <rect x="122" y="108" width="36" height="36" transform="rotate(45 140 126)" fill="#0D0E10" />
      </svg>
    </div>
  );
}

/**
 * Hero 3D centerpiece: "The Strategic Keystone".
 * Four precision-chamfered honed-obsidian architectural monoliths framing a
 * suspended brushed-steel keystone core and dual tilted gimbal rings, lit by a
 * procedural HDR PMREM studio room (MengTo/Skills: webgl-3d-object,
 * 3d-metal-material, add-mouse-driven-orbit).
 */
export function ArchitecturalMonolith3D() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [presetId, setPresetId] = useState<ViewPresetId>("perspective");
  const [webglReady, setWebglReady] = useState(true);
  const [animActive, setAnimActive] = useState(false);

  const presetRef = useRef<ViewPreset>(VIEW_PRESETS[0]!);
  const targetPointerRef = useRef({ x: 0, y: 0 });
  const dragStateRef = useRef({
    active: false,
    lastX: 0,
    userYawOffset: 0,
    spinVelocity: 0,
  });
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const next = VIEW_PRESETS.find((p) => p.id === presetId) ?? VIEW_PRESETS[0]!;
    presetRef.current = next;
    redrawRef.current();
  }, [presetId]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    if (!canUseWebGL()) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const envTarget = createArchitecturalStudioEnvironment(renderer);
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.42, 5.05);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x17191e,
      metalness: 0.24,
      roughness: 0.32,
      envMap: envTarget.texture,
      envMapIntensity: 0.95,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(0.64, 0.66, 0.69, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.2,
      envMap: envTarget.texture,
      envMapIntensity: 1.15,
    });
    const subtleRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(0.45, 0.47, 0.5, THREE.LinearSRGBColorSpace),
      metalness: 0.92,
      roughness: 0.28,
      envMap: envTarget.texture,
      envMapIntensity: 1.0,
    });
    materials.push(obsidianMat, steelMat, subtleRingMat);

    // Outer Architectural Quadrangle (4 ascending chamfered monolith columns)
    const monolithGroup = new THREE.Group();
    const specs: Array<{ x: number; z: number; h: number; collarY: number }> = [
      { x: -0.92, z: 0.42, h: 1.48, collarY: 0.18 },
      { x: -0.34, z: -0.78, h: 1.92, collarY: 0.36 },
      { x: 0.46, z: -0.68, h: 2.24, collarY: 0.52 },
      { x: 0.96, z: 0.4, h: 1.68, collarY: 0.24 },
    ];

    const collarGeo = new THREE.BoxGeometry(0.43, 0.022, 0.43);
    geometries.push(collarGeo);

    specs.forEach((s) => {
      const colGeo = createChamferedBlock(0.38, s.h, 0.38, 0.032);
      geometries.push(colGeo);
      const col = new THREE.Mesh(colGeo, obsidianMat);
      col.position.set(s.x, -1.28 + s.h * 0.5, s.z);
      col.castShadow = true;
      col.receiveShadow = true;
      monolithGroup.add(col);

      const collar = new THREE.Mesh(collarGeo, steelMat);
      collar.position.set(s.x, -1.28 + s.h * 0.5 + s.collarY, s.z);
      monolithGroup.add(collar);
    });

    // Subtle square architectural plinth line connecting the quadrangle base
    const basePlateGeo = createChamferedBlock(2.45, 0.06, 1.95, 0.015);
    geometries.push(basePlateGeo);
    const basePlate = new THREE.Mesh(basePlateGeo, obsidianMat);
    basePlate.position.set(0, -1.31, -0.14);
    basePlate.receiveShadow = true;
    monolithGroup.add(basePlate);

    scene.add(monolithGroup);

    // Inner Suspended Keystone Core + Tilted Precision Gimbal Rings
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0.16, 0);

    const keystoneGeo = createChamferedBlock(0.62, 0.62, 0.62, 0.045);
    geometries.push(keystoneGeo);
    const keystone = new THREE.Mesh(keystoneGeo, steelMat);
    keystone.rotation.set(0.45, 0.62, 0.2);
    keystone.castShadow = true;
    coreGroup.add(keystone);

    const innerRingGeo = new THREE.TorusGeometry(1.12, 0.018, 16, 80);
    const outerRingGeo = new THREE.TorusGeometry(1.38, 0.012, 16, 96);
    geometries.push(innerRingGeo, outerRingGeo);

    const innerRing = new THREE.Mesh(innerRingGeo, steelMat);
    innerRing.rotation.set(Math.PI * 0.42, 0.25, 0);
    coreGroup.add(innerRing);

    const outerRing = new THREE.Mesh(outerRingGeo, subtleRingMat);
    outerRing.rotation.set(Math.PI * 0.56, -0.45, 0.3);
    coreGroup.add(outerRing);

    scene.add(coreGroup);

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.34);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.15);
    keyLight.position.set(3.6, 5.2, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 2.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8e0ec, 0.88);
    rimLight.position.set(-4.2, 1.6, -3.0);
    scene.add(rimLight);

    // Grounded contact shadow receiver
    const shadowGeo = new THREE.PlaneGeometry(6.2, 6.2);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    geometries.push(shadowGeo);
    materials.push(shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -1.34, 0);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(120, Math.round(rect.width));
      const height = Math.max(120, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const smoothPointer = { x: 0, y: 0 };
    const smoothPreset = {
      yaw: presetRef.current.yaw,
      pitch: presetRef.current.pitch,
      camY: presetRef.current.camY,
      camZ: presetRef.current.camZ,
    };

    let autoTime = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let inView = true;
    let disposed = false;

    const renderFrame = (dt: number) => {
      const p = presetRef.current;
      const drag = dragStateRef.current;
      const alpha = prefersReducedMotion ? 1 : 1 - Math.pow(1 - 0.055, dt * 60);

      smoothPointer.x += (targetPointerRef.current.x - smoothPointer.x) * alpha;
      smoothPointer.y += (targetPointerRef.current.y - smoothPointer.y) * alpha;

      smoothPreset.yaw += (p.yaw - smoothPreset.yaw) * alpha;
      smoothPreset.pitch += (p.pitch - smoothPreset.pitch) * alpha;
      smoothPreset.camY += (p.camY - smoothPreset.camY) * alpha;
      smoothPreset.camZ += (p.camZ - smoothPreset.camZ) * alpha;

      if (!prefersReducedMotion) {
        if (!drag.active) {
          drag.userYawOffset += drag.spinVelocity * dt;
          drag.spinVelocity *= Math.exp(-2.6 * dt);
          if (Math.abs(drag.spinVelocity) < 0.001) drag.spinVelocity = 0;
          autoTime += dt;
        }
      }

      // Opposing multi-layer parallax & rotation (MengTo/Skills: add-mouse-driven-orbit)
      camera.position.x = -smoothPointer.x * 0.45;
      camera.position.y = smoothPreset.camY + smoothPointer.y * 0.24;
      camera.position.z = smoothPreset.camZ;
      camera.lookAt(camera.position.x * 0.42, camera.position.y * 0.42, 0);

      monolithGroup.rotation.y =
        smoothPreset.yaw + drag.userYawOffset + autoTime * 0.14 + smoothPointer.x * 0.08;
      monolithGroup.rotation.x = smoothPreset.pitch * 0.35 + smoothPointer.y * 0.04;

      coreGroup.rotation.y =
        -smoothPreset.yaw * 0.4 + drag.userYawOffset * 0.5 - autoTime * 0.22 - smoothPointer.x * 0.12;
      coreGroup.position.y = prefersReducedMotion
        ? 0.16
        : 0.16 + Math.sin(autoTime * 0.85) * 0.065;
      innerRing.rotation.z = autoTime * 0.18;
      outerRing.rotation.x = Math.PI * 0.56 + Math.sin(autoTime * 0.4) * 0.08;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || !inView || document.hidden || prefersReducedMotion) {
        setAnimActive(false);
        return;
      }
      const rawDt = (now - lastTime) * 0.001;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 1 / 30);
      renderFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || prefersReducedMotion || !inView || document.hidden) return;
      if (!rafId) {
        lastTime = performance.now();
        setAnimActive(true);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setAnimActive(false);
    };

    redrawRef.current = () => {
      if (disposed) return;
      renderFrame(1 / 60);
      if (!prefersReducedMotion) startLoop();
    };

    resize();
    renderFrame(1 / 60);

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        resize();
        renderFrame(1 / 60);
      });
      ro.observe(stage);
    }

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          inView = Boolean(entry?.isIntersecting);
          if (inView) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(stage);
    } else if (!prefersReducedMotion) {
      startLoop();
    }

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (inView) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibility);
      ro?.disconnect();
      io?.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.pointerType === "mouse") {
      targetPointerRef.current = {
        x: ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        y: -(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1),
      };
    }
    if (dragStateRef.current.active) {
      const dx = event.clientX - dragStateRef.current.lastX;
      dragStateRef.current.lastX = event.clientX;
      dragStateRef.current.userYawOffset += dx * 0.0085;
      dragStateRef.current.spinVelocity = dx * 0.14;
      if (prefersReducedMotion) redrawRef.current();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStateRef.current.active = true;
    dragStateRef.current.lastX = event.clientX;
    dragStateRef.current.spinVelocity = 0;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handlePointerLeave = () => {
    dragStateRef.current.active = false;
    targetPointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Top Vitrine Telemetry Bar */}
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-sage sm:text-[10px]">
        <span className="font-semibold text-forest">
          FIG. 01 · STRATEGIC KEYSTONE
        </span>
        <span>DRAG TO ROTATE</span>
      </div>

      {/* 3D Canvas Stage */}
      <div
        ref={stageRef}
        data-animation-active={animActive ? "true" : "false"}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{ touchAction: "pan-y" }}
        className="relative h-[290px] w-full cursor-grab select-none active:cursor-grabbing sm:h-[350px] lg:h-[390px]"
      >
        <DiagonalCornerGuides className="opacity-[0.18]" />
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="block h-full w-full"
          />
        ) : (
          <MonolithWireframeFallback />
        )}
      </div>

      {/* Bottom Interactive Camera Preset Pills */}
      <div
        role="group"
        aria-label="3D architectural view presets"
        className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline bg-canvas/80"
      >
        {VIEW_PRESETS.map((preset) => {
          const active = preset.id === presetId;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={active}
              onClick={() => setPresetId(preset.id)}
              className={`min-h-[38px] px-2 py-2 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors sm:text-[9.5px] ${
                active
                  ? "bg-forest font-semibold text-canvas"
                  : "text-slate-sage hover:bg-pure hover:text-forest"
              }`}
            >
              <span className="hidden sm:inline">{preset.code} </span>
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
