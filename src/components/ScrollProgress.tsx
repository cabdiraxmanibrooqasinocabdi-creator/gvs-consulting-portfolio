"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * 1px champagne-gold global scroll progress line pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-px bg-hairline pointer-events-none"
    >
      <motion.div
        className="h-full origin-left bg-gold"
        style={{ scaleX }}
      />
    </div>
  );
}
