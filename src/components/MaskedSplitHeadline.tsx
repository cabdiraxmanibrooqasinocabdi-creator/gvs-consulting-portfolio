"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface MaskedSplitHeadlineProps {
  lines: readonly string[];
  accentWord?: string;
  accentClassName?: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Renders an editorial multi-line headline with masked vertical reveal.
 * Observes the untransformed outer container with `useInView` so shifted children
 * inside `overflow-hidden` wrappers never miss their IntersectionObserver trigger.
 */
export function MaskedSplitHeadline({
  lines,
  accentWord,
  accentClassName = "text-gold italic",
  as = "h2",
  id,
  className = "",
  lineClassName = "",
  delay = 0,
  immediate = false,
}: MaskedSplitHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const shouldReveal = immediate || isInView;
  const Tag = as;

  const renderLine = (line: string) => {
    if (!accentWord || !line.includes(accentWord)) {
      return line;
    }

    const parts = line.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className={accentClassName}>{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <Tag ref={containerRef} id={id} className={className}>
      {lines.map((line, idx) => (
        <span
          key={`${idx}-${line.slice(0, 12)}`}
          className={`block overflow-hidden ${lineClassName}`}
        >
          {prefersReducedMotion ? (
            <span className="block">{renderLine(line)}</span>
          ) : (
            <motion.span
              className="block will-change-transform"
              initial={immediate ? { y: "105%", opacity: 0.001 } : { y: "105%", opacity: 0.001 }}
              animate={
                shouldReveal
                  ? { y: "0%", opacity: 1 }
                  : { y: "105%", opacity: 0.001 }
              }
              transition={{
                duration: 0.68,
                delay: delay + idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {renderLine(line)}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}
