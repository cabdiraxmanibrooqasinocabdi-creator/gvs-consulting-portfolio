"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GvsLogo } from "@/components/GvsLogo";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { IntroPhase } from "@/hooks/useIntroChoreography";

interface IntroCurtainProps {
  phase: IntroPhase;
  onSkip: () => void;
}

/**
 * Crisp 0.70s architectural dual-shutter aperture opening directly onto the
 * full-bleed Google Flow cinema Hero (respects Escape skip and reduced motion).
 */
export function IntroCurtain({ phase, onSkip }: IntroCurtainProps) {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const isVisible = phase === "curtain" || phase === "reveal";

  useEffect(() => {
    if (isVisible) {
      lockScroll("intro-curtain");
    } else {
      unlockScroll("intro-curtain");
    }
    return () => {
      unlockScroll("intro-curtain");
    };
  }, [isVisible, lockScroll, unlockScroll]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="gvs-intro-curtain"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          className="pointer-events-auto fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="GVS Consulting welcome transition"
        >
          {/* Obsidian dual architectural shutter blades parting horizontally */}
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
            <motion.div
              className="h-full border-e border-canvas/15 bg-forest"
              initial={{ x: "0%" }}
              animate={
                phase === "reveal"
                  ? {
                      x: "-101%",
                      transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    }
                  : { x: "0%" }
              }
            />
            <motion.div
              className="h-full bg-forest"
              initial={{ x: "0%" }}
              animate={
                phase === "reveal"
                  ? {
                      x: "101%",
                      transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    }
                  : { x: "0%" }
              }
            />
          </div>

          <motion.div
            className="relative z-10 flex items-center justify-between px-6 pt-8 sm:px-10"
            initial={{ opacity: 0 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, transition: { duration: 0.14 } }
                : { opacity: 1, transition: { duration: 0.2 } }
            }
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4D6D2]">
              GVS CONSULTING · BUSINESS ADVISORY
            </span>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-[44px] px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-canvas transition-opacity hover:opacity-75"
            >
              Skip
            </button>
          </motion.div>

          <motion.div
            className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, scale: 1.02, transition: { duration: 0.16 } }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                  }
            }
          >
            <GvsLogo
              variant="full"
              tone="light"
              className="h-auto w-[240px] sm:w-[290px]"
              decorative
            />
          </motion.div>

          <motion.div
            className="relative z-10 flex items-center justify-between px-6 pb-8 sm:px-10"
            initial={{ opacity: 0 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, transition: { duration: 0.14 } }
                : { opacity: 1, transition: { duration: 0.2 } }
            }
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4D6D2]">
              STRATEGY · OPERATIONS · GROWTH
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas">
              EN · SV · NL · AR
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
