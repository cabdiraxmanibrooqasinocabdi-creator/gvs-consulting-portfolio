"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const BLUR_LAYERS = [
  {
    blur: "0.5px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)",
  },
  {
    blur: "1.5px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 34%, rgba(0,0,0,0) 80%)",
  },
  {
    blur: "3px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 62%)",
  },
  {
    blur: "6px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 44%)",
  },
] as const;

/**
 * Stepped multi-layer viewport-top progressive blur feathering content scrolling
 * beneath the fixed header (MengTo/Skills: progressive-blur).
 */
export function ProgressiveBlurEdge() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") {
      setVisible(false);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[35] hidden h-20 transition-opacity duration-300 lg:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {BLUR_LAYERS.map((layer, index) => (
        <div
          key={index}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${layer.blur})`,
            WebkitBackdropFilter: `blur(${layer.blur})`,
            maskImage: layer.mask,
            WebkitMaskImage: layer.mask,
          }}
        />
      ))}
    </div>
  );
}
