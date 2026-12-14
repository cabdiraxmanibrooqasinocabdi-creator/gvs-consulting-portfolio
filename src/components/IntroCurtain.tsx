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

const SLAT_INDICES = [0, 1, 2, 3, 4] as const;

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
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="GVS Consulting welcome transition"
        >
          {/* Bright daylight architectural slats */}
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-5">
            {SLAT_INDICES.map((index) => (
              <motion.div
                key={index}
                className="relative h-full bg-canvas border-r border-hairline last:border-r-0"
                initial={{ y: "0%" }}
                animate={
                  phase === "reveal"
                    ? {
                        y: "-102%",
                        transition: {
                          duration: 0.56,
                          delay: index * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                    : { y: "0%" }
                }
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-8"
            initial={{ opacity: 0, y: -6 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, y: -10, transition: { duration: 0.24 } }
                : { opacity: 1, y: 0, transition: { duration: 0.36 } }
            }
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-sage">
              GVS CONSULTING · ADVISORY &amp; SYSTEMS
            </span>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-[44px] px-3 font-mono text-[11px] uppercase tracking-[0.2em] text-forest hover:text-leaf transition-colors"
            >
              Skip
            </button>
          </motion.div>

          <motion.div
            className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, y: -20, transition: { duration: 0.28 } }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  }
            }
          >
            <GvsLogo variant="full" tone="dark" className="w-[260px] sm:w-[320px] h-auto" decorative />
          </motion.div>

          <motion.div
            className="relative z-10 flex items-center justify-between px-6 sm:px-10 pb-8"
            initial={{ opacity: 0 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, transition: { duration: 0.2 } }
                : { opacity: 1, transition: { duration: 0.4, delay: 0.1 } }
            }
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-sage">
              HOTEL · TRANSPORT · SOFTWARE
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest">
              EN · SV · NL · AR
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
