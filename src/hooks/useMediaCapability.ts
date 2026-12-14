"use client";

import { useEffect, useState } from "react";

export interface MediaCapability {
  hasMounted: boolean;
  isDesktopFinePointer: boolean;
  isTallTabletPlus: boolean;
  isLargeDesktop: boolean;
}

const DEFAULT_CAPABILITY: MediaCapability = {
  hasMounted: false,
  isDesktopFinePointer: false,
  isTallTabletPlus: false,
  isLargeDesktop: false,
};

function readCapability(): MediaCapability {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return {
      hasMounted: true,
      isDesktopFinePointer: false,
      isTallTabletPlus: false,
      isLargeDesktop: false,
    };
  }

  return {
    hasMounted: true,
    isDesktopFinePointer:
      window.matchMedia("(min-width: 1024px)").matches &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    isTallTabletPlus:
      window.matchMedia("(min-width: 1024px) and (min-height: 680px)").matches,
    isLargeDesktop:
      window.matchMedia("(min-width: 1280px) and (min-height: 800px)").matches,
  };
}

/**
 * Hydration-safe post-mount capability hook matching pointer fidelity and viewport gates.
 * Always returns conservative defaults on SSR and first client render.
 */
export function useMediaCapability(): MediaCapability {
  const [capability, setCapability] = useState<MediaCapability>(
    DEFAULT_CAPABILITY
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const update = () => {
      setCapability(readCapability());
    };

    update();

    if (typeof window.matchMedia !== "function") {
      return;
    }

    const queries = [
      window.matchMedia("(min-width: 1024px)"),
      window.matchMedia("(hover: hover) and (pointer: fine)"),
      window.matchMedia("(min-width: 1024px) and (min-height: 680px)"),
      window.matchMedia("(min-width: 1280px) and (min-height: 800px)"),
    ];

    for (const mq of queries) {
      mq.addEventListener("change", update);
    }

    return () => {
      for (const mq of queries) {
        mq.removeEventListener("change", update);
      }
    };
  }, []);

  return capability;
}
