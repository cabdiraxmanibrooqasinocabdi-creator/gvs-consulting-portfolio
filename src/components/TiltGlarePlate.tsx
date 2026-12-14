"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useMediaCapability } from "@/hooks/useMediaCapability";

interface TiltGlarePlateProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Executive 3D perspective tilt + cursor-tracking champagne-gold specular glare.
 * Strictly gated to fine desktop pointers without reduced-motion preference.
 */
export function TiltGlarePlate({
  children,
  className = "",
  maxTilt = 3.5,
}: TiltGlarePlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isDesktopFinePointer } = useMediaCapability();
  const ref = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });
  const smoothGlareX = useSpring(glareX, { stiffness: 180, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 180, damping: 24 });
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 200,
    damping: 26,
  });

  const glareGradient = useMotionTemplate`radial-gradient(circle 280px at ${smoothGlareX}% ${smoothGlareY}%, rgba(229, 200, 120, 0.16), transparent 72%)`;

  const enabled = Boolean(isDesktopFinePointer && !prefersReducedMotion);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set(-(py - 0.5) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
  };

  if (!enabled) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={`relative ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareGradient,
            opacity: smoothGlareOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
        />
      </motion.div>
    </div>
  );
}
