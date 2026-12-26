"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { LeadershipSectionContent } from "@/types/gvs";

interface LeadershipSectionProps {
  leadership: LeadershipSectionContent;
}

/**
 * Chapter 06 — Leadership (v13 Architectural Dyad):
 * Presents Founder & CEO Zakaria Osman and Co-Founder & COO Ayub Mumin strictly as
 * entrepreneurial business-advisory principals with zero portraits and zero fabricated credentials.
 */
export function LeadershipSection({ leadership }: LeadershipSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const { ui } = useLanguage();

  const handleInquireClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollTo("#contact", { offset: -64 });
    if (window.location.hash !== "#contact") {
      window.history.pushState(null, "", "#contact");
    }
  };

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="border-t border-hairline bg-mist/45 py-16 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              <span className="font-semibold text-forest">06</span>
              <span>—</span>
              <span>{leadership.eyebrow}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="leadership-heading"
              lines={[leadership.title]}
              className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.08} className="space-y-2.5 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage">
              {leadership.intro}
            </p>
            <p className="text-sm font-medium text-ink">
              {leadership.principlesNote}
            </p>
          </ScrollReveal>
        </div>

        {/* Dual Co-Founder Architectural Dyad (Obsidian & Alabaster) */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {leadership.executives.map((exec, index) => {
            const isPrimaryDark = index === 0;
            return (
              <ScrollReveal key={exec.name} delay={index * 0.08} className="h-full">
                <div
                  data-forest-surface={isPrimaryDark ? "true" : undefined}
                  className={
                    isPrimaryDark
                      ? "gvs-shadow-md flex h-full flex-col justify-between bg-forest p-8 text-canvas sm:p-10"
                      : "gvs-shadow-sm flex h-full flex-col justify-between border border-hairline bg-pure p-8 text-ink sm:p-10"
                  }
                >
                  <div>
                    <div
                      className={`flex items-center justify-between border-b pb-5 ${
                        isPrimaryDark ? "border-canvas/15" : "border-hairline"
                      }`}
                    >
                      <GvsLogo
                        variant="monogram"
                        tone={isPrimaryDark ? "light" : "dark"}
                        className="h-8 w-auto"
                        decorative
                      />
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                          isPrimaryDark ? "text-[#D4D6D2]" : "text-leaf"
                        }`}
                      >
                        {ui.leadership.cardEyebrow} · 0{index + 1}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="font-display text-3xl sm:text-[2.6rem] sm:leading-[1.08]">
                        {exec.name}
                      </h3>
                      <p
                        className={`mt-2 font-mono text-xs uppercase tracking-[0.18em] ${
                          isPrimaryDark ? "text-[#D4D6D2]" : "text-slate-sage"
                        }`}
                      >
                        {exec.role}
                      </p>
                    </div>

                    <p
                      className={`mt-6 text-sm leading-relaxed sm:text-base ${
                        isPrimaryDark ? "text-canvas/85" : "text-slate-sage"
                      }`}
                    >
                      {exec.mandate}
                    </p>
                  </div>

                  <div className="mt-10">
                    <div
                      className={`border-t pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] ${
                        isPrimaryDark
                          ? "border-canvas/15 text-[#D4D6D2]"
                          : "border-hairline text-forest"
                      }`}
                    >
                      {exec.focusAreas.join("  ·  ")}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Unboxed Institutional Commitments & Integrity Strip */}
        <ScrollReveal
          delay={0.1}
          className="mt-14 border-t border-hairline-strong pt-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                {leadership.commitmentsHeading}
              </p>
              <ul className="grid gap-3 text-sm text-ink sm:grid-cols-2 sm:gap-x-10">
                {leadership.commitments.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-forest">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ScrollHairline className="my-5" />
              <p className="font-mono text-[11px] leading-relaxed text-slate-sage">
                {leadership.disclosureNote}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <a
                href="#contact"
                onClick={handleInquireClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-forest px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald sm:w-auto"
              >
                <TextRoll text={ui.leadership.inquireLabel} />
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
