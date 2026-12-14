"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export type IntroPhase = "pending" | "curtain" | "reveal" | "done";

export const INTRO_STORAGE_KEY = "gvs-intro-seen-v4";
export const INTRO_REPLAY_EVENT = "gvs:replay-intro";

interface UseIntroChoreographyResult {
  phase: IntroPhase;
  isActive: boolean;
  skip: () => void;
  replay: () => void;
}

/**
 * Coordinates the architectural first-visit curtain choreography.
 * Immediately bypasses on reduced-motion preferences or repeat visits in the same session,
 * and supports manual replay from the footer.
 */
export function useIntroChoreography(): UseIntroChoreographyResult {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("pending");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || mediaReduced) {
      setPhase("done");
      return;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setPhase("done");
      return;
    }

    setPhase("curtain");
  }, [prefersReducedMotion]);

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in hardened browsing contexts
    }
    setPhase("done");
  }, []);

  useEffect(() => {
    if (phase === "curtain") {
      const revealTimer = window.setTimeout(() => {
        setPhase("reveal");
      }, 1050);
      return () => window.clearTimeout(revealTimer);
    }

    if (phase === "reveal") {
      const doneTimer = window.setTimeout(() => {
        completeIntro();
      }, 720);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, completeIntro]);

  useEffect(() => {
    if (phase !== "curtain" && phase !== "reveal") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        completeIntro();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, completeIntro]);

  const replay = useCallback(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    setPhase("curtain");
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleReplayEvent = () => {
      replay();
    };
    window.addEventListener(INTRO_REPLAY_EVENT, handleReplayEvent);
    return () =>
      window.removeEventListener(INTRO_REPLAY_EVENT, handleReplayEvent);
  }, [replay]);

  return {
    phase,
    isActive: phase === "curtain" || phase === "reveal",
    skip: completeIntro,
    replay,
  };
}
