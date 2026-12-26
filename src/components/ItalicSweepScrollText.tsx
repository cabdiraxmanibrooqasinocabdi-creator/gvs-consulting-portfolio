"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

interface ItalicSweepScrollTextProps {
  text: string;
  /** Optional phrases inside `text` that sweep dynamically into editorial italic serif as you scroll */
  emphasisPhrases?: readonly string[];
  className?: string;
  as?: "p" | "blockquote";
  quotes?: boolean;
}

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

interface WordToken {
  word: string;
  emphasize: boolean;
}

function tokenizeWithEmphasis(
  text: string,
  emphasisPhrases: readonly string[]
): WordToken[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (emphasisPhrases.length === 0) {
    return words.map((word) => ({ word, emphasize: false }));
  }

  const lowerText = text.toLowerCase();
  const ranges: Array<[number, number]> = [];

  for (const phrase of emphasisPhrases) {
    const target = phrase.trim().toLowerCase();
    if (!target) continue;
    let from = 0;
    while (from < lowerText.length) {
      const idx = lowerText.indexOf(target, from);
      if (idx === -1) break;
      ranges.push([idx, idx + target.length]);
      from = idx + target.length;
    }
  }

  const tokens: WordToken[] = [];
  let cursor = 0;
  for (const word of words) {
    const pos = text.indexOf(word, cursor);
    const start = pos >= 0 ? pos : cursor;
    const end = start + word.length;
    cursor = end;
    const emphasize = ranges.some(([rStart, rEnd]) => start < rEnd && end > rStart);
    tokens.push({ word, emphasize });
  }

  return tokens;
}

/**
 * Scroll-driven editorial thesis statement (inspired by 21st.dev ItalicSweepScrollText).
 * Words rise and illuminate progressively with scroll while emphasized thesis phrases
 * sweep into italic editorial serif; Arabic RTL and reduced-motion stay unbroken.
 */
export function ItalicSweepScrollText({
  text,
  emphasisPhrases = [],
  className = "",
  as = "p",
  quotes = false,
}: ItalicSweepScrollTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [inView, setInView] = useState(false);

  const isArabic = locale === "ar" || ARABIC_CHAR_REGEX.test(text);
  const useStaticMode = Boolean(prefersReducedMotion) || isArabic;

  const tokens = useMemo(
    () => tokenizeWithEmphasis(text, emphasisPhrases),
    [text, emphasisPhrases]
  );
  const displayText = quotes ? `“${text}”` : text;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || useStaticMode || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [useStaticMode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || useStaticMode || !inView) return;

    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * 0.88;
      const endY = vh * 0.42;
      const probe = rect.top + rect.height * 0.35;
      const progress = Math.min(1, Math.max(0, (startY - probe) / Math.max(1, startY - endY)));

      const count = tokens.length;
      const spread = 0.28;

      for (let i = 0; i < count; i++) {
        const node = wordRefs.current[i];
        const token = tokens[i];
        if (!node || !token) continue;

        const wordStart = count > 1 ? (i / (count - 1)) * (1 - spread) : 0;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / spread));

        if (local >= 0.999) {
          node.style.opacity = "1";
          node.style.filter = "none";
          node.style.transform = "none";
        } else {
          const opacity = 0.24 + 0.76 * local;
          const blur = (1 - local) * 2.8;
          const yEm = (1 - local) * 0.1;
          node.style.opacity = opacity.toFixed(3);
          node.style.filter = `blur(${blur.toFixed(2)}px)`;
          node.style.transform = `translate3d(0, ${yEm.toFixed(3)}em, 0)`;
        }

        if (token.emphasize) {
          node.style.fontStyle = local > 0.52 ? "italic" : "normal";
        }
      }
    };

    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, useStaticMode, tokens]);

  const Tag = as;

  return (
    <Tag
      ref={containerRef as never}
      className={className}
      data-italic-sweep={useStaticMode ? "static" : "words"}
    >
      {useStaticMode ? (
        displayText
      ) : (
        <>
          <span className="sr-only">{displayText}</span>
          <span aria-hidden="true">
            {quotes ? "“" : ""}
            {tokens.map((token, index) => (
              <span key={`${token.word}-${index}`}>
                <span
                  ref={(node) => {
                    wordRefs.current[index] = node;
                  }}
                  className={`inline-block will-change-[opacity,transform] ${
                    token.emphasize ? "decoration-current/35" : ""
                  }`}
                  style={{ opacity: 0.24 }}
                >
                  {token.word}
                </span>
                {index < tokens.length - 1 ? " " : ""}
              </span>
            ))}
            {quotes ? "”" : ""}
          </span>
        </>
      )}
    </Tag>
  );
}
