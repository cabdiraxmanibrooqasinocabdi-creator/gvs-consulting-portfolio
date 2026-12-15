"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { ResumeEntry } from "@/types/gvs";

interface ResumeTimelineProps {
  entries: readonly ResumeEntry[];
  unavailableNotice: string;
}

export function ResumeTimeline({
  entries,
  unavailableNotice,
}: ResumeTimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });

  if (entries.length === 0) {
    return unavailableNotice ? (
      <div className="border border-hairline bg-pure p-6 text-sm text-slate-sage">
        {unavailableNotice}
      </div>
    ) : null;
  }

  return (
    <div
      ref={containerRef}
      className="divide-y divide-hairline border-y border-hairline bg-pure px-6"
    >
      {entries.map((entry, idx) => (
        <motion.div
          key={`${entry.role}-${idx}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion
              ? undefined
              : isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
          }
          transition={{
            duration: 0.45,
            delay: Math.min(idx * 0.06, 0.24),
            ease: [0.16, 1, 0.3, 1],
          }}
          className="grid gap-3 py-5 sm:grid-cols-[155px_1fr] sm:gap-6"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-leaf sm:flex-col sm:items-start sm:gap-1">
            <span>{entry.startYear}</span>
            <span className="font-semibold text-forest">{entry.endYear}</span>
          </div>

          <div>
            <h4 className="font-display text-xl sm:text-2xl text-ink">
              {entry.role}
            </h4>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-sage">
              {entry.organizationOrSector}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-sage">
              {entry.summary}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
