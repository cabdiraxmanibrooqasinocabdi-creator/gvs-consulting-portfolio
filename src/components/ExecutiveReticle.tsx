"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

/**
 * Refined contextual reticle for fine desktop pointers only.
 * Activates exclusively when hovering elements tagged with `[data-cursor-label]`.
 * Leaves native cursor visible for clear executive usability and zero disorientation.
 */
export function ExecutiveReticle() {
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();
  const [label, setLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!isDesktopFinePointer || prefersReducedMotion) {
      setIsVisible(false);
      setLabel(null);
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX.set(event.clientX + 18);
      mouseY.set(event.clientY + 18);

      const target = event.target as Element | null;
      const cursorHost = target?.closest<HTMLElement>("[data-cursor-label]");
      const nextLabel = cursorHost?.dataset.cursorLabel ?? null;

      if (nextLabel) {
        setLabel(nextLabel);
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [isDesktopFinePointer, prefersReducedMotion, mouseX, mouseY]);

  if (!isDesktopFinePointer || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: isVisible && label ? 1 : 0,
        scale: isVisible && label ? 1 : 0.92,
      }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[70] select-none border border-gold/55 bg-[#0A0A0A]/92 px-3 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(229,200,120,0.22)]"
    >
      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold-highlight whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {label ?? ""}
      </span>
    </motion.div>
  );
}
