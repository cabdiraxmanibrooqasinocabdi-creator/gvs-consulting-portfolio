"use client";

import { useState } from "react";
import { Globe, Menu } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { SUPPORTED_LOCALES, useLanguage } from "@/components/LanguageProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { MobileNavigation } from "@/components/MobileNavigation";
import { TextRoll } from "@/components/TextRoll";
import type { ChapterDefinition } from "@/types/gvs";

interface NavigationProps {
  brandName: string;
  chapters: readonly ChapterDefinition[];
  activeChapterId: ChapterDefinition["id"];
  isOverForest?: boolean;
}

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-lg focus:border focus:border-forest focus:bg-canvas focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-forest"
      >
        Skip to main content
      </a>

      <header
        data-forest-surface={isOverForest ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
          isOverForest
            ? "border-canvas/15 bg-forest/92 text-canvas"
            : "border-hairline bg-canvas/90 text-ink"
        }`}
      >
        <div className="relative z-10 mx-auto flex h-[74px] max-w-editorial items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-14">
          {/* Left: Bespoke Forest Green GVS Logo */}
          <a
            href="#overview"
            aria-label={`${brandName} — ${chapters[0]?.label ?? "Overview"}`}
            className="flex min-h-[44px] shrink-0 items-center py-1 transition-opacity hover:opacity-85"
          >
            <GvsLogo
              variant="compact"
              tone={isOverForest ? "light" : "dark"}
              className="h-9 w-auto"
              decorative
            />
          </a>

          {/* Center: Desktop Chapter Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navChapters.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`group inline-flex min-h-[40px] items-center gap-1.5 text-[12px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap ${
                    isOverForest
                      ? isActive
                        ? "text-canvas"
                        : "text-canvas/75 hover:text-canvas"
                      : isActive
                        ? "text-forest font-semibold"
                        : "text-slate-sage hover:text-forest"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isOverForest
                        ? "text-[#98D4B4]"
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

          {/* Right: 4-Language Switcher + Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              role="group"
              aria-label={ui.languageLabel}
              className={`hidden sm:inline-flex items-center gap-0.5 rounded-full border p-1 ${
                isOverForest
                  ? "border-canvas/20 bg-canvas/10"
                  : "border-hairline bg-mist"
              }`}
            >
              <Globe
                className={`ms-2 me-1 h-3.5 w-3.5 shrink-0 ${
                  isOverForest ? "text-[#98D4B4]" : "text-leaf"
                }`}
                aria-hidden="true"
              />
              {SUPPORTED_LOCALES.map((loc) => {
                const selected = locale === loc.code;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    aria-pressed={selected}
                    title={loc.nativeName}
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? isOverForest
                          ? "bg-canvas text-forest shadow-sm"
                          : "bg-forest text-canvas shadow-sm"
                        : isOverForest
                          ? "text-canvas/80 hover:text-canvas"
                          : "text-slate-sage hover:text-forest"
                    }`}
                  >
                    {loc.shortLabel}
                  </button>
                );
              })}
            </div>

            <MagneticButton strength={6} className="hidden md:inline-block">
              <a
                href="#contact"
                className={`group/cta inline-flex min-h-[42px] items-center rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.02em] transition-all whitespace-nowrap ${
                  isOverForest
                    ? "bg-canvas text-forest hover:bg-mint"
                    : "bg-forest text-canvas hover:bg-emerald shadow-sm"
                }`}
              >
                <TextRoll text={ui.navCta} />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={ui.openMenuLabel}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-drawer"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-colors lg:hidden ${
                isOverForest
                  ? "border-canvas/25 bg-canvas/10 text-canvas"
                  : "border-hairline bg-pure text-ink hover:border-forest/40"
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
