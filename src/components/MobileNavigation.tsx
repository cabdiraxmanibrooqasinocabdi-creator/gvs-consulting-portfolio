"use client";

import { useRef, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, X } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { SUPPORTED_LOCALES, useLanguage } from "@/components/LanguageProvider";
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
  const { locale, setLocale, ui } = useLanguage();

  useFocusTrap({
    isOpen,
    containerRef: drawerRef,
    onClose,
    initialFocusRef: closeButtonRef,
  });

  const handleLinkSelect = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onClose();
    window.requestAnimationFrame(() => {
      scrollTo(href, { offset: -74 });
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
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-canvas px-6 py-5 lg:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <a
              href="#overview"
              onClick={(e) => handleLinkSelect(e, "#overview")}
              className="flex items-center"
              aria-label={brandName}
            >
              <GvsLogo variant="compact" tone="dark" className="h-9 w-auto" decorative />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={ui.closeMenuLabel}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-hairline bg-pure px-4 text-xs font-semibold text-ink transition-colors hover:border-forest"
            >
              <span>{ui.drawer.closeButton}</span>
              <X className="h-4 w-4 text-forest" aria-hidden="true" />
            </button>
          </div>

          {/* Language Switcher for Mobile */}
          <div className="py-5 border-b border-hairline">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-sage mb-3">
              <Globe className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              <span>{ui.languageLabel}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORTED_LOCALES.map((loc) => {
                const selected = locale === loc.code;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    aria-pressed={selected}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                      selected
                        ? "border-forest bg-forest text-canvas"
                        : "border-hairline bg-pure text-ink hover:border-forest/40"
                    }`}
                  >
                    <span>{loc.nativeName}</span>
                    <span className="font-mono text-[10px] opacity-75">
                      {loc.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Links */}
          <nav
            aria-label="Mobile chapters"
            className="flex flex-1 flex-col justify-center py-6"
          >
            <ul className="divide-y divide-hairline">
              {chapters.map((chapter, idx) => {
                const isActive = activeChapterId === chapter.id;
                return (
                  <motion.li
                    key={chapter.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + idx * 0.035, duration: 0.28 }}
                  >
                    <a
                      href={`#${chapter.id}`}
                      onClick={(e) => handleLinkSelect(e, `#${chapter.id}`)}
                      className="flex min-h-[56px] items-center justify-between py-3 text-start transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-leaf">
                          {chapter.number}
                        </span>
                        <span
                          className={`font-display text-3xl font-normal ${
                            isActive ? "text-forest" : "text-ink"
                          }`}
                        >
                          {chapter.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-forest/65"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom CTA */}
          <div className="border-t border-hairline pt-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkSelect(e, "#contact")}
              className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-emerald"
            >
              {ui.navCta}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
