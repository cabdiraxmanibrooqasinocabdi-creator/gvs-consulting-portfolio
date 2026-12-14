"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { useLanguage } from "@/components/LanguageProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { FounderProfile } from "@/types/gvs";

interface PrincipalSectionProps {
  principal: FounderProfile;
}

/**
 * Pure typographic Practice & Leadership section — no portraits, no personal details,
 * and no academic/NDA credentials. Highlights Partner & Lead Consultant Zakaria Osman
 * alongside Hotel Advisory, Transport Business, and Software Systems/Websites/Apps.
 */
export function PrincipalSection({ principal }: PrincipalSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const { ui } = useLanguage();

  const handleInquireClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollTo("#contact", { offset: -74 });
    if (window.location.hash !== "#contact") {
      window.history.pushState(null, "", "#contact");
    }
  };

  return (
    <section
      id="principal"
      aria-labelledby="principal-heading"
      className="border-t border-hairline bg-mist/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Pure Architectural Leadership Lockup (No Portrait) */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-hairline bg-pure p-7 sm:p-8 shadow-sm lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-hairline pb-5">
                <GvsLogo variant="monogram" tone="dark" className="h-11 w-11" decorative />
                <span className="rounded-full bg-mint px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest">
                  {ui.principal.leadershipBadge}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-leaf">
                  05 — GVS CONSULTING
                </p>
                {principal.fullName && (
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl text-ink">
                    {principal.fullName}
                  </h3>
                )}
                <p className="mt-1 text-sm font-medium text-forest">
                  {principal.roleTitle}
                </p>
              </div>

              <div className="mt-6 space-y-2 border-t border-hairline pt-5">
                {principal.focusStack.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-mist px-3.5 py-2.5 text-xs font-medium text-ink"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <blockquote className="mt-6 border-s-2 border-forest ps-4 text-xs sm:text-sm italic leading-relaxed text-slate-sage">
                &ldquo;{principal.advisoryPhilosophy}&rdquo;
              </blockquote>

              <div className="mt-7">
                <MagneticButton strength={6} className="w-full sm:w-auto">
                  <a
                    href="#contact"
                    onClick={handleInquireClick}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-emerald sm:w-auto"
                  >
                    <TextRoll text={ui.principal.inquireWithPrincipal} />
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Column: Practice Overview, Resumé & Strengths */}
          <div className="lg:col-span-8">
            <MaskedSplitHeadline
              as="h2"
              id="principal-heading"
              lines={[principal.headline]}
              className="font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.08] text-ink"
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
            <div className="mt-12">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-forest font-semibold">
                {ui.principal.resumeHeading}
              </h3>
              <ResumeTimeline
                entries={principal.resumeEntries}
                unavailableNotice={principal.resumeUnavailableNotice}
              />
            </div>

            {/* Core Disciplines */}
            <div className="mt-10">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-leaf">
                {ui.principal.disciplinesHeading}
              </p>
              <div className="flex flex-wrap gap-2">
                {principal.disciplines.map((discipline) => (
                  <span
                    key={discipline}
                    className="rounded-full border border-hairline bg-pure px-4 py-1.5 text-xs font-medium text-ink"
                  >
                    {discipline}
                  </span>
                ))}
              </div>
            </div>

            {/* Two-Column Methodology: Advisory × Software Engineering */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-pure p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-leaf">
                  {principal.methodology.traditional.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ink">
                  {principal.methodology.traditional.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-sage">
                  {principal.methodology.traditional.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-forest/20 bg-mint/45 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest font-semibold">
                  {principal.methodology.modern.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ink">
                  {principal.methodology.modern.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  {principal.methodology.modern.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf"
                        aria-hidden="true"
                      />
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
