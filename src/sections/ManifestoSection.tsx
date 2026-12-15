"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { KineticMarquee } from "@/components/KineticMarquee";
import type { ManifestoStatement } from "@/types/gvs";

interface ManifestoSectionProps {
  title: string;
  statements: readonly ManifestoStatement[];
  marqueeItems: readonly string[];
  showMarquee?: boolean;
}

function ScrubbedPrincipleRow({
  statement,
  index,
}: {
  statement: ManifestoStatement;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 90%", "center 48%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const ruleScaleX = useTransform(scrollYProgress, [0, 1], [0.18, 1]);

  return (
    <div
      ref={rowRef}
      className="relative grid gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:items-baseline"
    >
      <span className="font-mono text-xs text-[#B4E0C9] lg:col-span-2">
        0{index + 1}
      </span>
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity }}
        className="lg:col-span-10 will-change-[opacity]"
      >
        <p className="font-display text-[clamp(1.8rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-canvas">
          <span className="block">{statement.lead}</span>
          <span className="block italic text-[#B4E0C9]">
            {statement.emphasis}
          </span>
        </p>
      </motion.div>

      <motion.span
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: ruleScaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#B4E0C9]/35 will-change-transform"
      />
    </div>
  );
}

export function ManifestoSection({
  title,
  statements,
  marqueeItems,
  showMarquee = true,
}: ManifestoSectionProps) {
  return (
    <section
      id="philosophy"
      data-forest-surface="true"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-forest py-20 text-canvas sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#B4E0C9]">
          <span className="font-semibold">03</span>
          <span>—</span>
          <h2
            id="philosophy-heading"
            className="font-mono text-xs uppercase tracking-[0.2em]"
          >
            {title}
          </h2>
        </div>

        <div className="border-t border-canvas/15">
          {statements.map((statement, idx) => (
            <ScrubbedPrincipleRow
              key={statement.id}
              statement={statement}
              index={idx}
            />
          ))}
        </div>
      </div>

      {showMarquee && marqueeItems.length > 0 && (
        <KineticMarquee items={marqueeItems} className="mt-14" />
      )}
    </section>
  );
}
