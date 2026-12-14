"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface KineticMarqueeProps {
  items: readonly string[];
  separator?: string;
  reverse?: boolean;
  speedPxPerSec?: number;
  variant?: "solid" | "stroke" | "stroke-gold";
  className?: string;
}

/**
 * Scroll-velocity-reactive horizontal ticker.
 * Continuously advances in its base direction and smoothly boosts velocity proportionally
 * to real scroll inertia before decaying smoothly back to cruise speed.
 */
export function KineticMarquee({
  items,
  separator = "✦",
  reverse = false,
  speedPxPerSec = 52,
  variant = "solid",
  className = "",
}: KineticMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSegmentRef = useRef<HTMLDivElement>(null);
  const velocityBoostRef = useRef(0);
  const hoveredRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const track = trackRef.current;
    const firstSeg = firstSegmentRef.current;
    if (!track || !firstSeg) return;

    let offsetPx = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let rafId = 0;
    let disposed = false;

    const handleScrollDelta = (velocityOrDelta: number) => {
      const clamped = Math.max(-24, Math.min(24, velocityOrDelta));
      velocityBoostRef.current = clamped;
    };

    const onWindowScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;
      handleScrollDelta(dy * 0.25);
    };

    let unsubLenis: (() => void) | undefined;
    if (lenis) {
      unsubLenis = lenis.on("scroll", ({ velocity }: { velocity: number }) => {
        handleScrollDelta(velocity * 0.45);
      });
    } else {
      window.addEventListener("scroll", onWindowScroll, { passive: true });
    }

    const tick = (now: number) => {
      if (disposed) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const segmentWidth = firstSeg.getBoundingClientRect().width;
      if (segmentWidth > 10 && !document.hidden) {
        const direction = reverse ? 1 : -1;
        const speedMultiplier = hoveredRef.current ? 0.28 : 1;
        const baseStep = direction * speedPxPerSec * dt * speedMultiplier;
        const velocityStep =
          direction * Math.abs(velocityBoostRef.current) * 6 * dt;

        offsetPx += baseStep + velocityStep;

        if (offsetPx <= -segmentWidth) {
          offsetPx += segmentWidth;
        } else if (offsetPx >= 0) {
          offsetPx -= segmentWidth;
        }

        track.style.transform = `translate3d(${offsetPx.toFixed(2)}px, 0, 0)`;
      }

      velocityBoostRef.current *= 0.91;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      unsubLenis?.();
      window.removeEventListener("scroll", onWindowScroll);
    };
  }, [prefersReducedMotion, lenis, reverse, speedPxPerSec]);

  const textStyleClass =
    variant === "stroke"
      ? "gvs-stroke-text"
      : variant === "stroke-gold"
        ? "gvs-stroke-gold"
        : "text-ivory";

  if (prefersReducedMotion) {
    return (
      <div
        className={`flex flex-wrap items-center justify-center gap-6 px-6 ${className}`}
      >
        {items.map((item) => (
          <span
            key={item}
            className={`font-sans text-2xl font-extrabold uppercase tracking-[-0.02em] sm:text-4xl ${textStyleClass}`}
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const renderGroup = (prefix: string) =>
    items.map((item, idx) => (
      <span
        key={`${prefix}-${idx}-${item}`}
        className={`flex items-center gap-10 font-sans text-[clamp(2rem,4.9vw,4.75rem)] font-extrabold uppercase tracking-[-0.03em] ${textStyleClass}`}
      >
        <span>{item}</span>
        {separator === "diamond" ? (
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-gold" />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 bg-elevated font-mono text-lg text-gold sm:h-12 sm:w-12"
          >
            {separator}
          </span>
        )}
      </span>
    ));

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`gvs-marquee-mask overflow-hidden py-2 ${className}`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div
          ref={firstSegmentRef}
          className="flex shrink-0 items-center gap-10 pr-10"
        >
          {renderGroup("a")}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-10 pr-10"
        >
          {renderGroup("b")}
        </div>
      </div>
    </div>
  );
}
