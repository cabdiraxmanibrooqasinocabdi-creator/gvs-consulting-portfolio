"use client";

import { useEffect, useRef, useState } from "react";

const DISCIPLINES = [
  "BUSINESS ADVISORY",
  "STRATEGIC GROWTH",
  "OPERATIONAL DEVELOPMENT",
  "SYSTEMS THINKING",
  "COMMERCIAL PROBLEM SOLVING",
  "PRIVATE CLIENT ADVISORY",
] as const;

/**
 * Monochrome editorial discipline marquee ribbon at the foot of Chapter 01,
 * automatically paused when offscreen (MengTo/Skills: marquee-loop, optimize-web-animations).
 */
export function CapabilitiesRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const items = [...DISCIPLINES, ...DISCIPLINES];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-animation-active={inView ? "true" : "false"}
      className="gvs-marquee-mask overflow-hidden border-y border-hairline bg-pure py-3.5"
    >
      <div className="gvs-marquee-track items-center gap-10 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-slate-sage sm:text-[10.5px]">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
            <span className="font-medium text-forest">{item}</span>
            <span className="text-ink/25">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
