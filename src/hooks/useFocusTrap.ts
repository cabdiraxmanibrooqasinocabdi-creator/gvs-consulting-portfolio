"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface UseFocusTrapOptions {
  isOpen: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
  onPrevious?: () => void;
  onNext?: () => void;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  );
  return nodes.filter((el) => !el.hasAttribute("disabled"));
}

/**
 * Accessible focus trap + ref-counted scroll lock (Lenis + native overflow)
 * with focus restoration, Escape handling, and optional horizontal arrow navigation.
 */
export function useFocusTrap({
  isOpen,
  containerRef,
  onClose,
  initialFocusRef,
  onPrevious,
  onNext,
}: UseFocusTrapOptions): void {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const previousActiveRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onPreviousRef = useRef(onPrevious);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onCloseRef.current = onClose;
    onPreviousRef.current = onPrevious;
    onNextRef.current = onNext;
  }, [onClose, onPrevious, onNext]);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveRef.current = document.activeElement as HTMLElement | null;

    const container = containerRef.current;
    if (container) {
      const target =
        initialFocusRef?.current ?? getFocusableElements(container)[0];
      if (target) {
        if (
          typeof window !== "undefined" &&
          (target.offsetParent !== null || target === document.activeElement)
        ) {
          target.focus({ preventScroll: true });
        } else {
          // Support headless / jsdom test environments where layout geometry is zeroed
          target.focus({ preventScroll: true });
        }
      }
    }

    lockScroll("focus-trap");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (
        event.key === "ArrowLeft" &&
        onPreviousRef.current &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        onPreviousRef.current();
        return;
      }

      if (
        event.key === "ArrowRight" &&
        onNextRef.current &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        onNextRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const currentContainer = containerRef.current;
      if (!currentContainer) return;

      const focusables = getFocusableElements(currentContainer);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !currentContainer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !currentContainer.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      unlockScroll("focus-trap");

      const prevEl = previousActiveRef.current;
      if (prevEl && typeof prevEl.focus === "function") {
        prevEl.focus({ preventScroll: true });
      }
    };
  }, [isOpen, containerRef, initialFocusRef, lockScroll, unlockScroll]);
}
