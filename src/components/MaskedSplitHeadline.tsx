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
  splitBy?: "lines" | "words" | "chars";
}

const EASE_EXECUTIVE = [0.16, 1, 0.3, 1] as const;

/**
 * Renders editorial display typography with masked vertical reveals at line,
 * word, or per-character granularity. Exposes one clean accessible string via `.sr-only`
 * and observes the untransformed heading element with `useInView`.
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
  splitBy = "words",
}: MaskedSplitHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const shouldReveal = immediate || isInView;
  const Tag = as;

  const accessibleText = lines.join(" ");

  const renderAccentString = (text: string) => {
    if (!accentWord || !text.includes(accentWord)) {
      return text;
    }
    const parts = text.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className={accentClassName}>{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  if (prefersReducedMotion) {
    return (
      <Tag ref={containerRef} id={id} className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className={`block ${lineClassName}`}>
            {renderAccentString(line)}
          </span>
        ))}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag ref={containerRef} id={id} className={className}>
      <span className="sr-only">{accessibleText}</span>
      <span aria-hidden="true" className="block select-none">
        {lines.map((line, lineIdx) => {
          const isAccentedLine =
            Boolean(accentWord) && line === accentWord;

          if (splitBy === "lines") {
            const itemDelay = delay + lineIdx * 0.085;
            return (
              <span
                key={`line-${lineIdx}`}
                className={`block overflow-hidden ${lineClassName}`}
              >
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "105%", opacity: 0.001 }}
                  animate={
                    shouldReveal
                      ? { y: "0%", opacity: 1 }
                      : { y: "105%", opacity: 0.001 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: itemDelay,
                    ease: EASE_EXECUTIVE,
                  }}
                >
                  {renderAccentString(line)}
                </motion.span>
              </span>
            );
          }

          const words = line.split(" ");

          if (splitBy === "words") {
            return (
              <span
                key={`line-w-${lineIdx}`}
                className={`block ${lineClassName}`}
              >
                {words.map((word) => {
                  const idx = runningIndex++;
                  const isAccentWord =
                    isAccentedLine ||
                    (Boolean(accentWord) && word.includes(accentWord!));
                  return (
                    <span
                      key={`w-${idx}`}
                      className="mr-[0.26em] inline-block overflow-hidden align-top last:mr-0"
                    >
                      <motion.span
                        className={`inline-block will-change-transform ${
                          isAccentWord ? accentClassName : ""
                        }`}
                        initial={{ y: "108%", opacity: 0.001 }}
                        animate={
                          shouldReveal
                            ? { y: "0%", opacity: 1 }
                            : { y: "108%", opacity: 0.001 }
                        }
                        transition={{
                          duration: 0.68,
                          delay: delay + idx * 0.048,
                          ease: EASE_EXECUTIVE,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            );
          }

          // Per-character staggered masked reveal
          return (
            <span
              key={`line-c-${lineIdx}`}
              className={`block ${lineClassName}`}
            >
              {words.map((word, wIdx) => {
                const isAccentWord =
                  isAccentedLine ||
                  (Boolean(accentWord) && word.includes(accentWord!));
                const chars = Array.from(word);

                return (
                  <span
                    key={`wc-${lineIdx}-${wIdx}`}
                    className={`mr-[0.24em] inline-flex overflow-hidden align-top last:mr-0 ${
                      isAccentWord ? accentClassName : ""
                    }`}
                  >
                    {chars.map((char, cIdx) => {
                      const idx = runningIndex++;
                      return (
                        <motion.span
                          key={`c-${idx}-${cIdx}`}
                          className="inline-block will-change-transform"
                          initial={{ y: "108%", opacity: 0.001 }}
                          animate={
                            shouldReveal
                              ? { y: "0%", opacity: 1 }
                              : { y: "108%", opacity: 0.001 }
                          }
                          transition={{
                            duration: 0.66,
                            delay: delay + idx * 0.022,
                            ease: EASE_EXECUTIVE,
                          }}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
