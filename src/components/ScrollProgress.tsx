"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Crisp Forest-Green top viewport scroll-progress hairline.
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
      className="fixed inset-x-0 top-0 z-50 h-[2px] bg-forest/10 pointer-events-none"
    >
      <motion.div
        className="h-full origin-left bg-forest"
        style={{ scaleX }}
      />
    </div>
  );
}
