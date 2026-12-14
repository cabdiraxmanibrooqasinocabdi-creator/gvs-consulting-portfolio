"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { MobileNavigation } from "@/components/MobileNavigation";
import { TextRoll } from "@/components/TextRoll";
import type { ChapterDefinition } from "@/types/gvs";

interface NavigationProps {
  brandName: string;
  chapters: readonly ChapterDefinition[];
  activeChapterId: ChapterDefinition["id"];
  isOverLight?: boolean;
}

/**
 * Floating perimeter-frame top navigation echoing minimal editorial portfolios.
 * Opacity-crossfading dark/light scrims + surface-adaptive focus indicators.
 */
export function Navigation({
  brandName,
  chapters,
  activeChapterId,
  isOverLight = false,
}: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navChapters = chapters.filter((chapter) => chapter.includeInTopNav);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:border focus:border-gold focus:bg-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-gold"
      >
        Skip to main content
      </a>

      <header
        data-light-header={isOverLight ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isOverLight ? "text-obsidian" : "text-ivory"
        }`}
      >
        {/* Crossfading backdrop scrims (CSS gradients cannot transition colors natively) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/95 to-transparent transition-opacity duration-300 ${
            isOverLight ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory via-ivory/95 to-transparent transition-opacity duration-300 ${
            isOverLight ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="relative z-10 mx-auto flex h-[72px] max-w-editorial items-center justify-between gap-4 px-6 sm:px-10 lg:px-12 xl:px-14">
          {/* Left: Minimal GVS. Mark */}
          <a
            href="#overview"
            aria-label={`${brandName} — Overview`}
            className="group flex min-h-[44px] shrink-0 items-center gap-2.5 py-2 transition-opacity hover:opacity-85"
          >
            <span
              className={`font-sans text-lg font-extrabold tracking-[-0.04em] transition-colors ${
                isOverLight ? "text-obsidian" : "text-ivory"
              }`}
            >
              GVS<span className={isOverLight ? "text-obsidian" : "text-gold"}>.</span>
            </span>
            <span
              className={`hidden font-mono text-[10px] uppercase tracking-[0.24em] sm:inline ${
                isOverLight ? "text-obsidian/70" : "text-stone"
              }`}
            >
              CONSULTING
            </span>
          </a>

          {/* Subtle Architectural Crosshair positioned clear of nav links */}
          <span
            aria-hidden="true"
            className={`pointer-events-none hidden h-3 w-3 items-center justify-center font-mono text-xs xl:inline-flex ${
              isOverLight ? "text-obsidian/45" : "text-gold/65"
            }`}
          >
            +
          </span>

          {/* Right: Desktop Chapter Links + Private Inquiry */}
          <div className="flex items-center gap-5 xl:gap-7">
            <nav
              aria-label="Primary chapter navigation"
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {navChapters.map((chapter) => {
                const isActive = activeChapterId === chapter.id;
                return (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors xl:text-[11px] ${
                      isActive
                        ? isOverLight
                          ? "text-obsidian"
                          : "text-ivory"
                        : isOverLight
                          ? "text-obsidian/65 hover:text-obsidian"
                          : "text-stone hover:text-ivory"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 transition-opacity ${
                        isActive
                          ? isOverLight
                            ? "bg-obsidian opacity-100"
                            : "bg-gold opacity-100"
                          : "bg-gold opacity-0 group-hover:opacity-60"
                      }`}
                    />
                    <TextRoll text={chapter.navLabel} />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-1 bottom-2 h-px origin-left transition-transform duration-300 ${
                        isOverLight ? "bg-obsidian" : "bg-gold"
                      } ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <MagneticButton className="hidden sm:inline-block">
              <a
                href="#contact"
                data-reticle-box
                className={`group hidden min-h-[44px] whitespace-nowrap border px-4 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors sm:inline-flex sm:items-center ${
                  isOverLight
                    ? "border-obsidian/40 bg-obsidian/5 text-obsidian hover:bg-obsidian hover:text-ivory"
                    : "border-gold/55 bg-obsidian/80 text-gold hover:border-gold hover:bg-gold hover:text-obsidian"
                }`}
              >
                <TextRoll text="Private Inquiry" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-drawer"
              aria-label="Open navigation menu"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border px-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors lg:hidden ${
                isOverLight
                  ? "border-obsidian/35 bg-ivory/90 text-obsidian"
                  : "border-hairline bg-obsidian/85 text-ivory hover:border-gold hover:text-gold"
              }`}
            >
              <span>Menu</span>
              <Menu
                className={`h-4 w-4 ${isOverLight ? "text-obsidian" : "text-gold"}`}
                aria-hidden="true"
              />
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
