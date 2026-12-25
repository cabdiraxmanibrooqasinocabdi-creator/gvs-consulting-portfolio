"use client";

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";

interface FlashlightGroupProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Neighborhood pointer-tracking controller (MengTo/Skills: gradient-border-flashlight).
 * Writes unclamped --flash-x / --flash-y CSS pixel coordinates onto every child card
 * in a single RAF frame so facing 1px borders across gutters illuminate together.
 */
export function FlashlightGroup({
  children,
  className = "",
  ...rest
}: FlashlightGroupProps) {
  const prefersReducedMotion = useReducedMotion();
  const groupRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = groupRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "120px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || !inView || prefersReducedMotion) return;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let pending = false;

    const clearCards = () => {
      const cards = group.querySelectorAll<HTMLElement>("[data-flashlight-card]");
      cards.forEach((card) => {
        card.style.setProperty("--flash-opacity", "0");
      });
    };

    const flush = () => {
      pending = false;
      const gRect = group.getBoundingClientRect();
      const margin = 180;
      const near =
        lastX >= gRect.left - margin &&
        lastX <= gRect.right + margin &&
        lastY >= gRect.top - margin &&
        lastY <= gRect.bottom + margin;

      const cards = group.querySelectorAll<HTMLElement>("[data-flashlight-card]");
      if (!near) {
        cards.forEach((card) => {
          card.style.setProperty("--flash-opacity", "0");
        });
        return;
      }

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--flash-x", `${lastX - rect.left}px`);
        card.style.setProperty("--flash-y", `${lastY - rect.top}px`);
        card.style.setProperty("--flash-opacity", "1");
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      lastX = event.clientX;
      lastY = event.clientY;
      if (!pending) {
        pending = true;
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", clearCards);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", clearCards);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [inView, prefersReducedMotion]);

  return (
    <div
      ref={groupRef}
      data-animation-active={inView && !prefersReducedMotion ? "true" : "false"}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

interface FlashlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "article";
  tone?: "light" | "dark";
  children: ReactNode;
}

export function FlashlightCard({
  as = "div",
  tone = "light",
  className = "",
  children,
  ...rest
}: FlashlightCardProps) {
  const sheenColor =
    tone === "dark" ? "rgba(246, 246, 244, 0.07)" : "rgba(13, 14, 16, 0.04)";
  const rimColor =
    tone === "dark" ? "rgba(246, 246, 244, 0.65)" : "rgba(13, 14, 16, 0.55)";

  const Tag = as;

  return (
    <Tag
      data-flashlight-card=""
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--flash-opacity, 0)",
          background: `radial-gradient(360px circle at var(--flash-x, -999px) var(--flash-y, -999px), ${sheenColor}, transparent 70%)`,
        }}
      />
      <span
        aria-hidden="true"
        className="gvs-flashlight-border pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--flash-opacity, 0)",
          background: `radial-gradient(240px circle at var(--flash-x, -999px) var(--flash-y, -999px), ${rimColor}, transparent 72%)`,
        }}
      />
      {children}
    </Tag>
  );
}
