"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { BioHighlightSegment } from "@/types/gvs";

interface ScrollRevealTextProps {
  segments?: readonly BioHighlightSegment[];
  children?: ReactNode;
  className?: string;
}

function ScrubbedBioSegment({
  segment,
  index,
  total,
  progress,
}: {
  segment: BioHighlightSegment;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.32);
  const opacity = useTransform(progress, [start, end], [0.32, 1]);

  if (segment.highlighted) {
    return (
      <motion.mark
        style={{ opacity }}
        className="mx-0.5 inline bg-gold px-1.5 py-0.5 font-semibold text-obsidian will-change-[opacity]"
      >
        {segment.text}
      </motion.mark>
    );
  }

  return (
    <motion.span
      style={{ opacity }}
      className="will-change-[opacity]"
    >
      {segment.text}
    </motion.span>
  );
}

/**
 * GPU-composited scroll-scrubbed opacity reveal across segmented editorial copy.
 * Renders immediately at full opacity when prefers-reduced-motion is enabled.
 */
export function ScrollRevealText({
  segments,
  children,
  className = "",
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "end 0.62"],
  });

  const blockOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 1]);

  if (prefersReducedMotion) {
    if (segments) {
      return (
        <div className={className}>
          <p className="text-base leading-[1.85] text-ivory/90 sm:text-lg">
            {segments.map((segment, index) =>
              segment.highlighted ? (
                <mark
                  key={index}
                  className="mx-0.5 inline bg-gold px-1.5 py-0.5 font-semibold text-obsidian"
                >
                  {segment.text}
                </mark>
              ) : (
                <span key={index}>{segment.text}</span>
              )
            )}
          </p>
        </div>
      );
    }
    return <div className={className}>{children}</div>;
  }

  if (segments) {
    return (
      <div ref={ref} className={className}>
        <p className="text-base leading-[1.85] text-ivory/90 sm:text-lg">
          {segments.map((segment, index) => (
            <ScrubbedBioSegment
              key={index}
              segment={segment}
              index={index}
              total={segments.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ opacity: blockOpacity }}
      className={`will-change-[opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}
