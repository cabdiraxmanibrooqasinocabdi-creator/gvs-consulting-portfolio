"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

/**
 * Executive precision cursor overlay for desktop fine pointers:
 * - Crosshair dot + live monospace XY coordinate readout
 * - Morphing 4-corner champagne-gold selection handles that snap onto `[data-reticle-box]` targets
 * - Crisp contextual action pill on `[data-cursor-label]` elements
 * Native system cursor remains untouched for effortless executive usability.
 */
export function ExecutiveReticle() {
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();
  const [label, setLabel] = useState<string | null>(null);
  const [boxActive, setBoxActive] = useState(false);
  const [pointerVisible, setPointerVisible] = useState(false);

  const coordRef = useRef<HTMLSpanElement>(null);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.35 });

  // Bounding selection reticle springs
  const boxLeft = useMotionValue(0);
  const boxTop = useMotionValue(0);
  const boxWidth = useMotionValue(24);
  const boxHeight = useMotionValue(24);

  const smoothLeft = useSpring(boxLeft, { stiffness: 280, damping: 28 });
  const smoothTop = useSpring(boxTop, { stiffness: 280, damping: 28 });
  const smoothWidth = useSpring(boxWidth, { stiffness: 280, damping: 28 });
  const smoothHeight = useSpring(boxHeight, { stiffness: 280, damping: 28 });

  useEffect(() => {
    if (!isDesktopFinePointer || prefersReducedMotion) {
      setLabel(null);
      setBoxActive(false);
      setPointerVisible(false);
      return;
    }

    let lastTarget: HTMLElement | null = null;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setPointerVisible(true);
      mouseX.set(event.clientX + 18);
      mouseY.set(event.clientY + 18);

      if (coordRef.current) {
        const cx = String(Math.round(event.clientX)).padStart(4, "0");
        const cy = String(Math.round(event.clientY)).padStart(4, "0");
        coordRef.current.textContent = `X ${cx} · Y ${cy}`;
      }

      const target = event.target as Element | null;
      const cursorHost = target?.closest<HTMLElement>("[data-cursor-label]");
      const nextLabel = cursorHost?.dataset.cursorLabel ?? null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const reticleHost = target?.closest<HTMLElement>("[data-reticle-box]");
      if (reticleHost) {
        if (reticleHost !== lastTarget) {
          lastTarget = reticleHost;
        }
        const rect = reticleHost.getBoundingClientRect();
        boxLeft.set(rect.left - 5);
        boxTop.set(rect.top - 5);
        boxWidth.set(rect.width + 10);
        boxHeight.set(rect.height + 10);
        setBoxActive(true);
      } else {
        lastTarget = null;
        setBoxActive(false);
      }
    };

    const handlePointerLeave = () => {
      lastTarget = null;
      setPointerVisible(false);
      setBoxActive(false);
      setLabel(null);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [
    isDesktopFinePointer,
    prefersReducedMotion,
    mouseX,
    mouseY,
    boxLeft,
    boxTop,
    boxWidth,
    boxHeight,
  ]);

  if (!isDesktopFinePointer || prefersReducedMotion) {
    return null;
  }

  return (
    <>
      {/* Morphing 4-corner champagne-gold selection reticle around hovered `[data-reticle-box]` */}
      <motion.div
        aria-hidden="true"
        style={{
          x: smoothLeft,
          y: smoothTop,
          width: smoothWidth,
          height: smoothHeight,
        }}
        animate={{ opacity: boxActive ? 1 : 0 }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed left-0 top-0 z-[69] select-none"
      >
        <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-gold" />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-gold" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-gold" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-gold" />
      </motion.div>

      {/* Precision coordinate tag or contextual action pill */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{
          opacity: pointerVisible ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[70] select-none"
      >
        {label ? (
          <div className="border border-gold/65 bg-[#0A0A0A]/[0.94] px-3 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(229,200,120,0.22)]">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold-highlight whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {label}
            </span>
          </div>
        ) : (
          <span
            ref={coordRef}
            className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-gold/50 whitespace-nowrap xl:inline-block"
          >
            X 0000 · Y 0000
          </span>
        )}
      </motion.div>
    </>
  );
}
