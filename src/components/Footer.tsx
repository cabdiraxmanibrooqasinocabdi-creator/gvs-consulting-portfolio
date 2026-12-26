"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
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
      data-fullbleed-dark="true"
      className="relative overflow-hidden bg-forest text-canvas"
    >
      <div className="mx-auto max-w-editorial px-5 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: Colophon & Dual Leadership */}
          <div className="md:col-span-5">
            <GvsLogo variant="compact" tone="light" className="h-8 w-auto" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C8CAC6]">
              {content.footer.subtitle}
            </p>
            <div className="mt-4 space-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D6D2]">
              {content.leadershipSection.executives.map((exec) => (
                <p key={exec.name}>
                  {exec.name} · {exec.role}
                </p>
              ))}
            </div>
            {content.contact.email?.isVerifiedBusinessEmail && (
              <div className="mt-3">
                <a
                  href={`mailto:${content.contact.email.address}`}
                  dir="ltr"
                  className="inline-flex min-h-[44px] items-center border-b border-canvas/30 font-mono text-xs text-canvas transition-colors hover:border-canvas hover:text-[#D4D6D2]"
                >
                  {content.contact.email.address}
                </a>
              </div>
            )}
          </div>

          {/* Center: 7-Chapter Navigation */}
          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4D6D2]">
              {ui.footer.navigationTitle}
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-canvas/85 transition-colors hover:text-canvas"
                  >
                    <span className="font-mono text-[10px] text-[#D4D6D2]">
                      {chapter.number}
                    </span>
                    <span>{chapter.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Slash Languages & Back to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4D6D2]">
                {ui.footer.languagesTitle}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {SUPPORTED_LOCALES.map((loc) => {
                  const active = locale === loc.code;
                  return (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[44px] items-center border-b transition-colors ${
                        active
                          ? "border-canvas font-semibold text-canvas"
                          : "border-transparent text-canvas/75 hover:text-canvas"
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
                className="inline-flex min-h-[44px] items-center gap-2 border border-canvas/25 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-canvas transition-colors hover:border-canvas hover:bg-canvas/10"
              >
                <span>{ui.footer.backToTop}</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Serif Wordmark */}
        <div className="mt-14 border-t border-canvas/15 pt-8">
          <p
            dir="ltr"
            aria-hidden="true"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            className="select-none text-[clamp(3.1rem,10.2vw,8.8rem)] font-normal leading-[0.88] tracking-[-0.03em] text-canvas/92"
          >
            {content.footer.wordmark}
          </p>
        </div>

        {/* Legal Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-canvas/15 pt-6 font-mono text-[11px] text-[#C8CAC6]">
          <span>
            © {year} {content.brand.copyrightHolder}. {ui.footer.rightsReserved}
          </span>
          <div className="flex items-center gap-5">
            {content.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-canvas"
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
