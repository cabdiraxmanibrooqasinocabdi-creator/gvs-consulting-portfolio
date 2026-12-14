"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, RotateCcw } from "lucide-react";
import { DotMatrixWordmark } from "@/components/DotMatrixWordmark";
import { MagneticButton } from "@/components/MagneticButton";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { StockholmClock } from "@/components/StockholmClock";
import { TextRoll } from "@/components/TextRoll";
import { INTRO_REPLAY_EVENT } from "@/hooks/useIntroChoreography";
import type { LegalLink, SocialLink } from "@/types/gvs";

interface FooterProps {
  wordmark: string;
  subtitle: string;
  copyrightHolder: string;
  socialLinks: readonly SocialLink[];
  calendarUrl?: string;
  calendarLabel?: string;
  legalLinks: readonly LegalLink[];
}

export function Footer({
  wordmark,
  subtitle,
  copyrightHolder,
  socialLinks,
  calendarUrl,
  calendarLabel,
  legalLinks,
}: FooterProps) {
  const { scrollTo } = useSmoothScroll();
  const verifiedSocials = socialLinks.filter((link) => link.isVerified);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    scrollTo(0, { duration: 1.35 });
  };

  const replayIntro = () => {
    scrollTo(0, { immediate: true });
    window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
  };

  return (
    <footer className="relative overflow-hidden bg-obsidian pb-14 pt-16 sm:pt-24 lg:pb-16">
      <PerspectiveGrid variant="deep" />

      <div className="relative z-10 mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        {/* Conditional Verified Channels / Calendar Bar (4-col -> 2x2 -> 1-col) */}
        {(verifiedSocials.length > 0 || calendarUrl) && (
          <div className="mb-16 grid grid-cols-1 border border-hairline bg-obsidian/70 sm:grid-cols-2 lg:grid-cols-4">
            {verifiedSocials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between border-b border-hairline px-5 py-4 transition-colors hover:bg-elevated sm:border-r lg:border-b-0"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                    <TextRoll text={link.label} />
                  </span>
                  {link.handle && (
                    <span className="mt-0.5 block text-sm text-ivory group-hover:text-gold">
                      {link.handle}
                    </span>
                  )}
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}

            {calendarUrl && (
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between px-5 py-4 transition-colors hover:bg-elevated"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                    SCHEDULING
                  </span>
                  <span className="mt-0.5 block text-sm text-ivory group-hover:text-gold">
                    <TextRoll text={calendarLabel || "Book Consultation"} />
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        )}

        {/* Interactive Champagne-Gold Dot-Matrix Monumental Wordmark */}
        <div className="border-b border-hairline pb-12 text-center sm:pb-16">
          <DotMatrixWordmark text={`${wordmark}.`} />
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.28em] text-stone sm:text-[11px]">
            {subtitle}
          </p>
        </div>

        {/* 3-Column Bottom Legal, Live Stockholm Clock & Controls */}
        <div className="mt-8 grid grid-cols-1 items-center gap-5 font-mono text-[11px] uppercase tracking-[0.2em] text-stone sm:grid-cols-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © {currentYear} {copyrightHolder}
            </span>
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group text-ivory/80 transition-colors hover:text-gold"
              >
                <TextRoll text={item.label} />
              </Link>
            ))}
          </div>

          <div className="sm:text-center">
            <StockholmClock className="text-ivory/80" />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <MagneticButton>
              <button
                type="button"
                data-reticle-box
                onClick={replayIntro}
                aria-label="Replay architectural opening curtain"
                className="group inline-flex min-h-[44px] items-center gap-2 border border-hairline px-3.5 py-2 text-stone transition-colors hover:border-gold hover:text-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <TextRoll text="Replay Intro" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                data-reticle-box
                onClick={scrollToTop}
                aria-label="Back to top of page"
                className="group inline-flex min-h-[44px] items-center gap-2 border border-hairline px-4 py-2 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <TextRoll text="Back to Top" />
                <ArrowUp className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
