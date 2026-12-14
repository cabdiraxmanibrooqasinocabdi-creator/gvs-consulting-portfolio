"use client";

import { useRef, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { ChapterDefinition } from "@/types/gvs";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  brandName: string;
  chapters: readonly ChapterDefinition[];
  activeChapterId: ChapterDefinition["id"];
}

export function MobileNavigation({
  isOpen,
  onClose,
  brandName,
  chapters,
  activeChapterId,
}: MobileNavigationProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useFocusTrap({
    isOpen,
    containerRef: drawerRef,
    onClose,
    initialFocusRef: closeButtonRef,
  });

  const handleLinkSelect = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onClose();
    window.requestAnimationFrame(() => {
      scrollTo(href, { offset: -72 });
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-editorial-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-lenis-prevent
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-obsidian px-6 py-5 lg:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <a
              href="#overview"
              onClick={(e) => handleLinkSelect(e, "#overview")}
              className="flex items-center gap-3 text-ivory"
            >
              <GvsLogo variant="compact" decorative className="h-7 w-auto" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ivory/90">
                {brandName}
              </span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-hairline px-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-hairline-hover hover:text-gold"
            >
              <span>Close</span>
              <X className="h-4 w-4 text-gold" aria-hidden="true" />
            </button>
          </div>

          {/* Editorial Index Links */}
          <nav aria-label="Mobile chapter directory" className="my-auto py-8">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-stone">
              INDEX · CHAPTERS 01–06
            </p>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {chapters.map((chapter) => {
                const isActive = chapter.id === activeChapterId;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={(e) => handleLinkSelect(e, `#${chapter.id}`)}
                      aria-current={isActive ? "location" : undefined}
                      className="group flex min-h-[56px] items-center justify-between py-3.5 transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.2em] text-gold">
                          {chapter.number}
                        </span>
                        <span
                          className={`font-serif text-2xl tracking-wide transition-colors sm:text-3xl ${
                            isActive
                              ? "text-gold"
                              : "text-ivory group-hover:text-gold"
                          }`}
                        >
                          {chapter.navLabel}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-gold" : "text-stone group-hover:text-gold"
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Drawer Footer CTA */}
          <div className="border-t border-hairline pt-5">
            <a
              href="#contact"
              onClick={(e) => handleLinkSelect(e, "#contact")}
              className="flex min-h-[48px] w-full items-center justify-center border border-gold bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-highlight"
            >
              Request a Private Consultation →
            </a>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-stone">
              PRIVATE ADVISORY · DISCREET ENGAGEMENTS
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
