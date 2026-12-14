"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { DotMatrixWordmark } from "@/components/DotMatrixWordmark";
import { GvsLogo } from "@/components/GvsLogo";
import { SUPPORTED_LOCALES, useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition, GvsContent } from "@/types/gvs";

interface FooterProps {
  content: GvsContent;
  chapters: readonly ChapterDefinition[];
}

export function Footer({ content, chapters }: FooterProps) {
  const { scrollTo } = useSmoothScroll();
  const { locale, setLocale, ui } = useLanguage();
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    scrollTo(0);
  };

  return (
    <footer
      data-forest-surface="true"
      className="relative overflow-hidden bg-forest text-canvas"
    >
      <div className="mx-auto max-w-editorial px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: Brand */}
          <div className="md:col-span-5">
            <GvsLogo variant="compact" tone="light" className="h-9 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C8DDD2]">
              {content.footer.subtitle}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#98D4B4]">
              {content.principal.fullName} · {content.principal.roleTitle}
            </p>
          </div>

          {/* Center: Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#98D4B4] mb-4">
              {ui.footer.navigationTitle}
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className="inline-flex min-h-[36px] items-center gap-2 text-canvas/85 transition-colors hover:text-[#98D4B4]"
                  >
                    <span className="font-mono text-[10px] text-[#98D4B4]">
                      {chapter.number}
                    </span>
                    <span>{chapter.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Language Switcher & Top Control */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#98D4B4] mb-3">
                {ui.footer.languagesTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_LOCALES.map((loc) => {
                  const active = locale === loc.code;
                  return (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      aria-pressed={active}
                      className={`min-h-[36px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                        active
                          ? "border-canvas bg-canvas text-forest font-semibold"
                          : "border-canvas/25 text-canvas/85 hover:border-canvas"
                      }`}
                    >
                      {loc.nativeName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-canvas/25 px-5 py-2 text-xs font-semibold text-canvas transition-colors hover:border-canvas hover:bg-canvas/10"
              >
                <span>{ui.footer.backToTop}</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Wordmark */}
        <div className="mt-12 border-t border-canvas/15 pt-8">
          <DotMatrixWordmark text={content.footer.wordmark} />
        </div>

        {/* Legal Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-canvas/15 pt-6 font-mono text-[11px] text-[#C8DDD2]">
          <span>
            © {year} {content.brand.copyrightHolder}. {ui.footer.rightsReserved}
          </span>
          <div className="flex items-center gap-5">
            {content.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-canvas"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
