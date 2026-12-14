"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CurtainImage } from "@/components/CurtainImage";
import { GvsLogo } from "@/components/GvsLogo";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { TiltGlarePlate } from "@/components/TiltGlarePlate";
import { useMediaCapability } from "@/hooks/useMediaCapability";
import type { FounderProfile } from "@/types/gvs";

interface PrincipalSectionProps {
  principal: FounderProfile;
}

export function PrincipalSection({ principal }: PrincipalSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isTallTabletPlus } = useMediaCapability();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFocusIdx, setActiveFocusIdx] = useState<number>(1);
  const [paused, setPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const enableParallax = Boolean(isTallTabletPlus && !prefersReducedMotion);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  // Pause auto-cycling focus stack when scrolled completely out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "100px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      paused ||
      !isVisible ||
      principal.focusStack.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveFocusIdx((prev) => (prev + 1) % principal.focusStack.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused, isVisible, principal.focusStack.length]);

  const portraitBadge = principal.fullName
    ? `${principal.fullName} / Portrait`
    : "Principal Advisor / Portrait";

  return (
    <section
      id="principal"
      ref={sectionRef}
      aria-labelledby="principal-heading"
      className="border-b border-hairline bg-elevated py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column (First on Mobile, Sticky Right on Desktop) */}
          <div className="lg:order-2 lg:col-span-5">
            <motion.div
              style={enableParallax ? { y: portraitParallaxY } : undefined}
              className="lg:sticky lg:top-24 will-change-transform"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="border border-hairline bg-obsidian px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ivory">
                  {portraitBadge}
                </span>
                {principal.location && (
                  <span className="font-mono text-[11px] text-stone">
                    {principal.location}
                  </span>
                )}
              </div>

              {/* Architectural Crop-Guide Frame */}
              <figure className="relative border border-hairline bg-obsidian p-3 sm:p-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-4 hidden h-4 w-px bg-hairline lg:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-4 hidden h-4 w-px bg-hairline lg:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 bg-gold"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-1 h-2 w-2 bg-gold"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 bg-gold"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 bg-gold"
                />

                <div
                  data-reticle-box
                  className="relative aspect-[3/4] w-full overflow-hidden bg-surface"
                >
                  {principal.portrait ? (
                    <TiltGlarePlate maxTilt={3} className="h-full w-full">
                      <CurtainImage className="h-full w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={principal.portrait.src}
                          alt={principal.portrait.alt}
                          width={principal.portrait.width}
                          height={principal.portrait.height}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </CurtainImage>
                    </TiltGlarePlate>
                  ) : (
                    <div className="gvs-grid-bg flex h-full w-full flex-col items-center justify-between p-8 text-center">
                      <GvsLogo
                        variant="monogram"
                        className="my-auto w-full max-w-[240px]"
                      />
                    </div>
                  )}
                </div>

                <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                  <span className="text-gold">{principal.portraitCaption}</span>
                  <span>
                    {principal.portrait
                      ? `${principal.portrait.width} × ${principal.portrait.height}`
                      : "STO · CET"}
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Editorial Bio, Spring-Reticle Focus Stack & Chronological Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:order-1 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
              <span className="border border-hairline px-2 py-0.5">05</span>
              <span>PRINCIPAL</span>
            </div>

            {principal.isVerified && principal.fullName && (
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gold-highlight">
                {principal.roleTitle}
              </p>
            )}

            <h2
              id="principal-heading"
              className="font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-ivory sm:text-4xl lg:text-[3rem]"
            >
              {principal.headline}
            </h2>

            {/* Interactive Focus Stack with Spring-Gliding Reticle Brackets */}
            {principal.focusStack.length > 0 && (
              <div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="mt-9 flex flex-col gap-3 border-y border-hairline py-6 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
                  I ARCHITECT
                </span>

                <div
                  role="group"
                  aria-label="Core advisory focus areas"
                  className="flex flex-col gap-1.5"
                >
                  {principal.focusStack.map((item, idx) => {
                    const isActive = idx === activeFocusIdx;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setActiveFocusIdx(idx)}
                        aria-pressed={isActive}
                        className={`relative w-fit px-3 py-1 text-left font-sans text-xl font-extrabold uppercase tracking-[-0.025em] transition-colors sm:text-2xl lg:text-[2.1rem] ${
                          isActive
                            ? "text-ivory"
                            : "text-stone/45 hover:text-ivory/80"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="principal-focus-reticle"
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 340,
                              damping: 30,
                            }}
                            className="pointer-events-none absolute inset-0"
                          >
                            <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-gold" />
                            <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-gold" />
                            <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-gold" />
                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-gold" />
                          </motion.span>
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Word/Segment-Level Scroll-Scrubbed Highlighted Narrative */}
            <ScrollRevealText
              segments={principal.highlightedBiography}
              className="mt-8"
            />

            <blockquote className="mt-8 border-l-2 border-gold pl-5 font-serif text-xl italic leading-relaxed text-ivory/95 sm:text-2xl">
              “{principal.advisoryPhilosophy}”
            </blockquote>

            {/* Chronological Experience & Academic Timeline */}
            <div className="mt-10">
              <ResumeTimeline
                entries={principal.resumeEntries}
                unavailableNotice={principal.resumeUnavailableNotice}
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Lower Executive Matrix: Credentials, Disciplines & Contrasting Methodology */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-hairline pt-12 lg:grid-cols-12">
          {/* Credentials & Core Disciplines Column */}
          <div className="space-y-8 lg:col-span-5">
            {principal.credentials.length > 0 && (
              <div>
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  CREDENTIALS & ADVISORY STANDARDS
                </p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {principal.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-center gap-3 border border-hairline bg-obsidian px-4 py-3 text-sm text-ivory/90"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 bg-gold"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {principal.disciplines.length > 0 && (
              <div>
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  CORE ADVISORY DISCIPLINES
                </p>
                <ul className="flex flex-wrap gap-2">
                  {principal.disciplines.map((discipline) => (
                    <li
                      key={discipline}
                      className="border border-hairline bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/90"
                    >
                      {discipline}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Contrasting Two-Column Methodology */}
          <div className="grid grid-cols-1 border border-hairline bg-obsidian sm:grid-cols-2 sm:divide-x sm:divide-hairline lg:col-span-7">
            <div className="border-b border-hairline p-6 sm:border-b-0 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                {principal.methodology.traditional.eyebrow}
              </p>
              <h3 className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">
                {principal.methodology.traditional.title}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {principal.methodology.traditional.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-ivory/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 bg-gold/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                {principal.methodology.modern.eyebrow}
              </p>
              <h3 className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">
                {principal.methodology.modern.title}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {principal.methodology.modern.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-ivory/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 bg-gold/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
