"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number }
  ) => void;
  lockScroll: (sourceId: string) => void;
  unlockScroll: (sourceId: string) => void;
  isLocked: boolean;
}

const standaloneLocks = new Set<string>();

function standaloneLock(sourceId: string) {
  if (typeof document === "undefined") return;
  const wasEmpty = standaloneLocks.size === 0;
  standaloneLocks.add(sourceId);
  if (wasEmpty) {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
}

function standaloneUnlock(sourceId: string) {
  if (typeof document === "undefined") return;
  standaloneLocks.delete(sourceId);
  if (standaloneLocks.size === 0) {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  scrollTo: () => {},
  lockScroll: standaloneLock,
  unlockScroll: standaloneUnlock,
  isLocked: false,
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lockSourcesRef = useRef<Set<string>>(new Set());
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion) {
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      lenisRef.current = null;
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const handleGsapTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(handleGsapTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(handleGsapTick);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  const applyLockState = useCallback((locked: boolean) => {
    const html = document.documentElement;
    const body = document.body;

    if (locked) {
      lenisRef.current?.stop();
      html.classList.add("lenis-stopped");
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.classList.remove("lenis-stopped");
      html.style.overflow = "";
      body.style.overflow = "";
      lenisRef.current?.start();
    }
    setIsLocked(locked);
  }, []);

  const lockScroll = useCallback(
    (sourceId: string) => {
      const wasEmpty = lockSourcesRef.current.size === 0;
      lockSourcesRef.current.add(sourceId);
      if (wasEmpty) {
        applyLockState(true);
      }
    },
    [applyLockState]
  );

  const unlockScroll = useCallback(
    (sourceId: string) => {
      if (!lockSourcesRef.current.has(sourceId)) return;
      lockSourcesRef.current.delete(sourceId);
      if (lockSourcesRef.current.size === 0) {
        applyLockState(false);
      }
    },
    [applyLockState]
  );

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; immediate?: boolean; duration?: number }
    ) => {
      if (typeof window === "undefined") return;

      const offset = options?.offset ?? 0;
      const immediate = Boolean(options?.immediate || prefersReducedMotion);

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset,
          immediate,
          duration: immediate ? 0 : (options?.duration ?? 1.25),
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: immediate ? "auto" : "smooth",
        });
        return;
      }

      const element =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const section = document.querySelector<HTMLElement>(href);
      if (!section) return;

      event.preventDefault();
      scrollTo(section, { offset: -72 });
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [scrollTo]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: lenisInstance,
      scrollTo,
      lockScroll,
      unlockScroll,
      isLocked,
    }),
    [lenisInstance, scrollTo, lockScroll, unlockScroll, isLocked]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
