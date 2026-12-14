"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Fine-pointer desktop magnetic pull wrapper.
 * Applies a subtle damped pull (max ±strength px) on mouse hover while preserving
 * exact keyboard/layout hitboxes and bypassing completely on touch or reduced motion.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 7,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();
  const hostRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 240, damping: 18, mass: 0.4 });

  const enabled = Boolean(isDesktopFinePointer && !prefersReducedMotion);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    rawX.set(Math.max(-strength, Math.min(strength, nx * strength)));
    rawY.set(Math.max(-strength, Math.min(strength, ny * strength)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!enabled) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={hostRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
