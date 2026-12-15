"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { SUPPORTED_LOCALES, useLanguage } from "@/components/LanguageProvider";
import { MobileNavigation } from "@/components/MobileNavigation";
import { TextRoll } from "@/components/TextRoll";
import type { ChapterDefinition } from "@/types/gvs";

interface NavigationProps {
  brandName: string;
  chapters: readonly ChapterDefinition[];
  activeChapterId: ChapterDefinition["id"];
  isOverForest?: boolean;
}

/**
 * Unboxed European editorial header with always-visible 1-tap EN/SV/NL/AR
 * switching on both mobile phones and desktop viewports.
 */
export function Navigation({
  brandName,
  chapters,
  activeChapterId,
  isOverForest = false,
}: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, ui } = useLanguage();
  const navChapters = chapters.filter((chapter) => chapter.includeInTopNav);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:border focus:border-forest focus:bg-canvas focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-forest"
      >
        Skip to main content
      </a>

      <header
        data-forest-header={isOverForest ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-sm transition-colors duration-300 ${
          isOverForest
            ? "border-canvas/15 bg-forest/95 text-canvas"
            : "border-hairline bg-canvas/95 text-ink"
        }`}
      >
        <div className="mx-auto flex h-[64px] sm:h-[68px] max-w-editorial items-center justify-between gap-2 px-4 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-4 lg:px-12 xl:px-14">
          {/* Desktop Left: Bare Section Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:col-span-5 lg:flex xl:gap-6"
          >
            {navChapters.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`group inline-flex min-h-[38px] items-center gap-1.5 border-b py-1 text-[12px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors ${
                    isOverForest
                      ? isActive
                        ? "border-canvas text-canvas"
                        : "border-transparent text-canvas/75 hover:text-canvas"
                      : isActive
                        ? "border-forest text-forest font-semibold"
                        : "border-transparent text-slate-sage hover:text-forest"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isOverForest
                        ? "text-[#B4E0C9]"
                        : isActive
                          ? "text-leaf"
                          : "text-slate-sage/65"
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <TextRoll text={chapter.navLabel} />
                </a>
              );
            })}
          </nav>

          {/* Center (Desktop) / Start (Mobile): Calligraphic Oval GVS Mark */}
          <div className="flex items-center lg:col-span-2 lg:justify-center">
            <a
              href="#overview"
              aria-label={`${brandName} — ${chapters[0]?.label ?? "Overview"}`}
              className="inline-flex min-h-[44px] items-center py-1 transition-opacity hover:opacity-80"
            >
              <GvsLogo
                variant="monogram"
                tone={isOverForest ? "light" : "dark"}
                className="h-7 sm:h-8 w-auto"
                decorative
              />
            </a>
          </div>

          {/* Right: 1-Tap EN / SV / NL / AR Language Bar (visible on phones & desktop) + CTA + Menu */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-5 lg:col-span-5">
            <div
              role="group"
              aria-label={ui.languageLabel}
              className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em]"
            >
              {SUPPORTED_LOCALES.map((loc, idx) => {
                const selected = locale === loc.code;
                return (
                  <span key={loc.code} className="inline-flex items-center gap-1 sm:gap-1.5">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className={isOverForest ? "text-canvas/30" : "text-forest/25"}
                      >
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      aria-pressed={selected}
                      title={loc.nativeName}
                      className={`min-h-[36px] px-1 transition-colors ${
                        selected
                          ? isOverForest
                            ? "font-semibold text-canvas underline underline-offset-4"
                            : "font-semibold text-forest underline underline-offset-4"
                          : isOverForest
                            ? "text-canvas/70 hover:text-canvas"
                            : "text-slate-sage hover:text-forest"
                      }`}
                    >
                      {loc.shortLabel}
                    </button>
                  </span>
                );
              })}
            </div>

            <a
              href="#contact"
              className={`group/cta hidden md:inline-flex min-h-[40px] items-center px-5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                isOverForest
                  ? "bg-canvas text-forest hover:bg-mint"
                  : "bg-forest text-canvas hover:bg-emerald"
              }`}
            >
              <TextRoll text={ui.navCta} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={ui.openMenuLabel}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-drawer"
              className={`inline-flex min-h-[42px] min-w-[42px] items-center justify-center border transition-colors lg:hidden ${
                isOverForest
                  ? "border-canvas/30 text-canvas"
                  : "border-hairline bg-pure text-ink hover:border-forest"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        brandName={brandName}
        chapters={chapters}
        activeChapterId={activeChapterId}
      />
    </>
  );
}
