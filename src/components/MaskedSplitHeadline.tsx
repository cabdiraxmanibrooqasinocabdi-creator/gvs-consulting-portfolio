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

export function MaskedSplitHeadline({
  lines,
  accentWord,
  accentClassName = "text-forest italic",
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
  const hasArabic = /[\u0600-\u06FF]/.test(accessibleText);
  const effectiveSplitBy = hasArabic ? "lines" : splitBy;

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

          if (effectiveSplitBy === "lines") {
            const itemDelay = delay + lineIdx * 0.085;
            const resolvedAccent = hasArabic
              ? accentClassName.replace(/\bitalic\b/g, "").trim()
              : accentClassName;
            return (
              <span
                key={`line-${lineIdx}`}
                className={`block overflow-hidden ${
                  hasArabic
                    ? "py-[0.16em] -my-[0.12em]"
                    : "pb-[0.18em] -mb-[0.14em]"
                } ${lineClassName}`}
              >
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "118%", opacity: 0.05 }}
                  animate={
                    shouldReveal
                      ? { y: "0%", opacity: 1 }
                      : { y: "118%", opacity: 0.05 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: itemDelay,
                    ease: EASE_EXECUTIVE,
                  }}
                >
                  {!accentWord || !line.includes(accentWord) ? (
                    line
                  ) : (
                    <>
                      {line.split(accentWord)[0]}
                      <span className={resolvedAccent}>{accentWord}</span>
                      {line.split(accentWord).slice(1).join(accentWord)}
                    </>
                  )}
                </motion.span>
              </span>
            );
          }

          if (effectiveSplitBy === "chars") {
            const words = line.split(" ");
            return (
              <span
                key={`chars-line-${lineIdx}`}
                className={`block overflow-hidden pb-[0.18em] -mb-[0.14em] ${lineClassName}`}
              >
                {words.map((word, wordIdx) => {
                  const isAccentWord =
                    isAccentedLine ||
                    (Boolean(accentWord) && word.includes(accentWord ?? ""));
                  const chars = Array.from(word);

                  return (
                    <span
                      key={`w-${lineIdx}-${wordIdx}`}
                      className="inline-block whitespace-nowrap"
                    >
                      {chars.map((char, charIdx) => {
                        const globalIndex = runningIndex++;
                        const charDelay = delay + Math.min(globalIndex, 28) * 0.016;

                        return (
                          <span
                            key={`c-${lineIdx}-${wordIdx}-${charIdx}`}
                            className="inline-block overflow-hidden align-top pb-[0.16em] -mb-[0.14em]"
                          >
                            <motion.span
                              className={`inline-block will-change-transform ${
                                isAccentWord ? accentClassName : ""
                              }`}
                              initial={{ y: "118%", opacity: 0 }}
                              animate={
                                shouldReveal
                                  ? { y: "0%", opacity: 1 }
                                  : { y: "118%", opacity: 0 }
                              }
                              transition={{
                                duration: 0.62,
                                delay: charDelay,
                                ease: EASE_EXECUTIVE,
                              }}
                            >
                              {char}
                            </motion.span>
                          </span>
                        );
                      })}
                      {wordIdx < words.length - 1 ? "\u00A0" : null}
                    </span>
                  );
                })}
              </span>
            );
          }

          const words = line.split(" ");
          return (
            <span
              key={`words-line-${lineIdx}`}
              className={`block overflow-hidden pb-[0.18em] -mb-[0.14em] ${lineClassName}`}
            >
              {words.map((word, wordIdx) => {
                const wordDelay = delay + runningIndex++ * 0.04;
                const isAccentWord =
                  isAccentedLine ||
                  (Boolean(accentWord) && word.includes(accentWord ?? ""));

                return (
                  <span
                    key={`w-${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-top pb-[0.16em] -mb-[0.14em]"
                  >
                    <motion.span
                      className={`inline-block will-change-transform ${
                        isAccentWord ? accentClassName : ""
                      }`}
                      initial={{ y: "118%", opacity: 0.05 }}
                      animate={
                        shouldReveal
                          ? { y: "0%", opacity: 1 }
                          : { y: "118%", opacity: 0.05 }
                      }
                      transition={{
                        duration: 0.68,
                        delay: wordDelay,
                        ease: EASE_EXECUTIVE,
                      }}
                    >
                      {word}
                    </motion.span>
                    {wordIdx < words.length - 1 ? "\u00A0" : null}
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
