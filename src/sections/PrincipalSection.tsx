"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { useLanguage } from "@/components/LanguageProvider";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { FounderProfile } from "@/types/gvs";

interface PrincipalSectionProps {
  principal: FounderProfile;
}

/**
 * Pure typographic Practice & Leadership folio featuring a Deep Forest Green
 * Partner Monolith contrasting against Cotton Paper Resumé ledger.
 * Zero portraits, zero personal life details, zero academic credentials.
 */
export function PrincipalSection({ principal }: PrincipalSectionProps) {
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
      id="principal"
      aria-labelledby="principal-heading"
      className="border-t border-hairline bg-mist/55 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Deep Forest Green Architectural Monolith (Zero Portrait) */}
          <div className="lg:col-span-4">
            <div
              data-forest-surface="true"
              className="bg-forest p-7 sm:p-8 text-canvas lg:sticky lg:top-24"
            >
              <div className="flex items-center justify-between border-b border-canvas/15 pb-5">
                <GvsLogo
                  variant="monogram"
                  tone="light"
                  className="h-8 sm:h-9 w-auto"
                  decorative
                />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B4E0C9]">
                  {ui.principal.leadershipBadge}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B4E0C9]">
                  05 — GVS CONSULTING
                </p>
                {principal.fullName && (
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl text-canvas">
                    {principal.fullName}
                  </h3>
                )}
                <p className="mt-1 text-sm font-medium text-[#C6D9CE]">
                  {principal.roleTitle}
                </p>
              </div>

              <ul className="mt-6 divide-y divide-canvas/15 border-y border-canvas/15">
                {principal.focusStack.map((item) => (
                  <li key={item} className="py-2.5 text-xs font-medium text-canvas/90">
                    {item}
                  </li>
                ))}
              </ul>

              <blockquote className="mt-6 border-s-2 border-[#B4E0C9] ps-4 text-xs sm:text-sm italic leading-relaxed text-[#C6D9CE]">
                &ldquo;{principal.advisoryPhilosophy}&rdquo;
              </blockquote>

              <div className="mt-7">
                <a
                  href="#contact"
                  onClick={handleInquireClick}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-canvas px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-mint sm:w-auto"
                >
                  <TextRoll text={ui.principal.inquireWithPrincipal} />
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Practice Narrative, Resumé Ledger & Core Matrix */}
          <div className="lg:col-span-8">
            <MaskedSplitHeadline
              as="h2"
              id="principal-heading"
              lines={[principal.headline]}
              className="font-display text-[clamp(2rem,3.9vw,3.3rem)] font-normal leading-[1.08] text-ink"
            />

            <p className="mt-6 text-base sm:text-xl leading-relaxed text-ink">
              {principal.highlightedBiography.map((seg, i) =>
                seg.highlighted ? (
                  <span key={i} className="font-semibold text-forest">
                    {seg.text}
                  </span>
                ) : (
                  <span key={i}>{seg.text}</span>
                )
              )}
            </p>

            <div className="mt-5 grid gap-5 text-sm sm:text-base leading-relaxed text-slate-sage sm:grid-cols-2">
              {principal.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Practice & Capability Resumé */}
            <div className="mt-10 sm:mt-12">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                {ui.principal.resumeHeading}
              </h3>
              <ResumeTimeline
                entries={principal.resumeEntries}
                unavailableNotice={principal.resumeUnavailableNotice}
              />
            </div>

            {/* Slash-Separated Discipline Index */}
            <div className="mt-10 border-b border-hairline pb-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
                {ui.principal.disciplinesHeading}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-ink">
                {principal.disciplines.join("  /  ")}
              </p>
            </div>

            {/* Sharp 2-Column Methodology Ledger */}
            <div className="mt-8 grid border border-hairline bg-pure sm:grid-cols-2 sm:divide-x sm:divide-hairline">
              <div className="border-b border-hairline p-6 sm:border-b-0 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-leaf">
                  {principal.methodology.traditional.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ink">
                  {principal.methodology.traditional.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-sage">
                  {principal.methodology.traditional.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-forest">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-mist/45 p-6 sm:p-7">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-forest">
                  {principal.methodology.modern.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ink">
                  {principal.methodology.modern.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  {principal.methodology.modern.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-leaf">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
