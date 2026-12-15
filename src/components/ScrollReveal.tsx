"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

const EASE_EXECUTIVE = [0.22, 1, 0.36, 1] as const;

/**
 * GPU-composited scroll entrance reveal for desktop and mobile viewports.
 * Falls back cleanly to static rendering when prefers-reduced-motion is enabled.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 22,
  duration = 0.65,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration, delay, ease: EASE_EXECUTIVE }}
      className={`will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollHairlineProps {
  className?: string;
  delay?: number;
}

/**
 * Architectural 1px horizontal rule that draws into view smoothly on scroll.
 */
export function ScrollHairline({
  className = "",
  delay = 0,
}: ScrollHairlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (prefersReducedMotion) {
    return (
      <span
        aria-hidden="true"
        className={`block h-px w-full bg-hairline ${className}`}
      />
    );
  }

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.72, delay, ease: EASE_EXECUTIVE }}
      className={`block h-px w-full origin-left bg-hairline will-change-transform rtl:origin-right ${className}`}
    />
  );
}
