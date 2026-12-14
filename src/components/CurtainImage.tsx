"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface CurtainImageProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Architectural shutter clip-path reveal + soft scale-settle for photography frames.
 * Observes the untransformed outer container via `useInView` with `amount: "some"`.
 */
export function CurtainImage({
  children,
  className = "",
  delay = 0,
}: CurtainImageProps) {
  const prefersReducedMotion = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(hostRef, { once: true, amount: "some" });

  if (prefersReducedMotion) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={hostRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{
          clipPath: "inset(100% 0% 0% 0%)",
          scale: 1.09,
        }}
        animate={
          isInView
            ? {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
              }
            : {
                clipPath: "inset(100% 0% 0% 0%)",
                scale: 1.09,
              }
        }
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="h-full w-full will-change-[clip-path,transform]"
      >
        {children}
      </motion.div>
    </div>
  );
}
