"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

interface ScrollScrubbedPassageProps {
  text: string;
  className?: string;
  as?: "p" | "blockquote";
  quotes?: boolean;
}

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

/**
 * Scroll-scrubbed word-by-word illumination passage
 * (MengTo/Skills: scroll-scrubbed-word-reveal).
 * Preserves an unsplit sr-only copy for screen readers and keeps Arabic RTL
 * text intact so connected script glyphs never break apart.
 */
export function ScrollScrubbedPassage({
  text,
  className = "",
  as = "p",
  quotes = false,
}: ScrollScrubbedPassageProps) {
  const prefersReducedMotion = useReducedMotion();
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [inView, setInView] = useState(false);

  const isArabic = locale === "ar" || ARABIC_CHAR_REGEX.test(text);
  const useWholePassageMode = Boolean(prefersReducedMotion) || isArabic;

  const words = useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);
  const displayText = quotes ? `“${text}”` : text;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || useWholePassageMode || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [useWholePassageMode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || useWholePassageMode || !inView) return;

    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * 0.88;
      const endY = vh * 0.44;
      const centerOrTop = rect.top + rect.height * 0.35;
      const raw = (startY - centerOrTop) / Math.max(1, startY - endY);
      const progress = Math.min(1, Math.max(0, raw));
      const count = words.length;
      const spread = 0.28;

      for (let i = 0; i < count; i++) {
        const node = wordRefs.current[i];
        if (!node) continue;
        const wordStart = count > 1 ? (i / (count - 1)) * (1 - spread) : 0;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / spread));

        if (local >= 0.999) {
          node.style.opacity = "1";
          node.style.filter = "none";
          node.style.transform = "none";
        } else {
          const opacity = 0.22 + 0.78 * local;
          const blur = (1 - local) * 3.2;
          const yEm = (1 - local) * 0.08;
          node.style.opacity = opacity.toFixed(3);
          node.style.filter = `blur(${blur.toFixed(2)}px)`;
          node.style.transform = `translate3d(0, ${yEm.toFixed(3)}em, 0)`;
        }
      }
    };

    const scheduleUpdate = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [inView, useWholePassageMode, words.length]);

  const Tag = as;

  return (
    <Tag
      ref={containerRef as never}
      className={className}
      data-scroll-scrubbed={useWholePassageMode ? "static" : "words"}
    >
      {useWholePassageMode ? (
        displayText
      ) : (
        <>
          <span className="sr-only">{displayText}</span>
          <span aria-hidden="true">
            {quotes ? "“" : ""}
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span
                  ref={(node) => {
                    wordRefs.current[index] = node;
                  }}
                  className="inline-block will-change-[opacity,transform]"
                  style={{ opacity: 0.22 }}
                >
                  {word}
                </span>
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
            {quotes ? "”" : ""}
          </span>
        </>
      )}
    </Tag>
  );
}
