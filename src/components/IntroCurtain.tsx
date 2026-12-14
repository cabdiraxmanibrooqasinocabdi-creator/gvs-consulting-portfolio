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
          aria-label="GVS Consulting architectural entrance"
        >
          {/* 5 architectural slats sweeping upward like an executive shutter */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-5"
          >
            {SLAT_INDICES.map((index) => (
              <motion.div
                key={index}
                className="relative h-full bg-[#0A0A0A] border-r border-gold/10 last:border-r-0"
                initial={{ y: "0%" }}
                animate={
                  phase === "reveal"
                    ? {
                        y: "-102%",
                        transition: {
                          duration: 0.68,
                          delay: index * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                    : { y: "0%" }
                }
              />
            ))}
          </div>

          {/* Top classification strip */}
          <motion.div
            className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-8"
            initial={{ opacity: 0, y: -8 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, y: -12, transition: { duration: 0.28 } }
                : { opacity: 1, y: 0, transition: { duration: 0.45 } }
            }
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-stone">
              STOCKHOLM · PRIVATE ADVISORY
            </span>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-[44px] px-3 font-mono text-[10px] uppercase tracking-[0.24em] text-gold hover:text-gold-highlight transition-colors"
            >
              Skip Intro [ESC]
            </button>
          </motion.div>

          {/* Center GVS monogram presentation */}
          <motion.div
            className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={
              phase === "reveal"
                ? {
                    opacity: 0,
                    y: -24,
                    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  }
            }
          >
            <GvsLogo variant="monogram" className="w-64 sm:w-80" />
            <motion.div
              className="mt-6 h-[1px] bg-gradient-to-r from-transparent via-gold/70 to-transparent"
              initial={{ width: 0, opacity: 0 }}
              animate={{
                width: 200,
                opacity: 1,
                transition: { duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              }}
            />
            <motion.p
              className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-stone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.45, delay: 0.28 } }}
            >
              Traditional Judgment · Modern Systems
            </motion.p>
          </motion.div>

          {/* Bottom hairline baseline */}
          <motion.div
            className="relative z-10 flex items-center justify-between px-6 sm:px-10 pb-8 font-mono text-[10px] uppercase tracking-[0.24em] text-stone/80"
            initial={{ opacity: 0 }}
            animate={
              phase === "reveal"
                ? { opacity: 0, transition: { duration: 0.25 } }
                : { opacity: 1, transition: { duration: 0.45, delay: 0.15 } }
            }
          >
            <span>01 / 06</span>
            <span>DISCREET CONSULTING</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
