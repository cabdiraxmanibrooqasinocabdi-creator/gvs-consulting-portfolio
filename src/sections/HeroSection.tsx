"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CornerJoints,
  DiagonalCornerGuides,
} from "@/components/ArchitecturalFrame";
import { CapabilitiesRibbon } from "@/components/CapabilitiesRibbon";
import {
  FlashlightCard,
  FlashlightGroup,
} from "@/components/FlashlightGroup";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { HeroContent } from "@/types/gvs";

const ArchitecturalMonolith3D = dynamic(
  () =>
    import("@/components/ArchitecturalMonolith3D").then(
      (mod) => mod.ArchitecturalMonolith3D
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex min-h-[360px] items-center justify-center font-mono text-[10px] uppercase tracking-[0.18em] text-slate-sage sm:min-h-[420px] lg:min-h-[468px]"
      >
        FIG. 01 · LOADING 3D MODEL
      </div>
    ),
  }
);

interface HeroSectionProps {
  hero: HeroContent;
  hasDesktopVideo?: boolean;
  hasPortraitVideo?: boolean;
}

/**
 * Chapter 01 — Overview: Split above-the-fold architectural Hero pairing
 * monumental editorial headline + CTAs with the live PBR Three.js Strategic
 * Keystone vitrine, followed by the 4 Positioning Pillars strip, offscreen-gated
 * headquarters atrium film, and discipline marquee ribbon.
 */
export function HeroSection({
  hero,
  hasDesktopVideo = false,
  hasPortraitVideo = false,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const cinemaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [videoInView, setVideoInView] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cinemaRef,
    offset: ["start end", "end start"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 1]);
  const innerY = useTransform(scrollYProgress, [0, 1], ["-3%", "4%"]);

  const handleAnchor = (
    event: MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    event.preventDefault();
    scrollTo(target, { offset: -64 });
    if (window.location.hash !== target) {
      window.history.pushState(null, "", target);
    }
  };

  const showVideo =
    !prefersReducedMotion &&
    ((isMobileViewport && hasPortraitVideo) || (!isMobileViewport && hasDesktopVideo));

  // Offscreen video playback gating (MengTo/Skills: optimize-web-animations)
  useEffect(() => {
    const cinemaEl = cinemaRef.current;
    if (!cinemaEl || !showVideo || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        setVideoInView(visible);
        const video = videoRef.current;
        if (!video) return;
        if (visible) {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(cinemaEl);
    return () => observer.disconnect();
  }, [showVideo]);

  const activeVideoSrc =
    isMobileViewport && hasPortraitVideo
      ? "/videos/hero-portrait.mp4"
      : "/videos/hero-atrium.mp4";

  return (
    <section
      id="overview"
      aria-labelledby="hero-headline"
      className="pb-0 pt-[74px] sm:pt-[84px] lg:pt-[88px]"
    >
      <div className="mx-auto max-w-editorial px-4 pb-12 sm:px-10 sm:pb-16 lg:px-12 lg:pb-20 xl:px-14">
        {/* Compact Balanced Masthead & Positioning Ledger Row */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-hairline pb-3.5">
          <p
            dir="ltr"
            aria-hidden="true"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            className="select-none text-[clamp(1.85rem,3.4vw,3.1rem)] font-normal leading-none tracking-[-0.025em] text-forest"
          >
            GVS Consulting
          </p>
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-sage sm:text-[10.5px] sm:tracking-[0.18em]">
            {hero.eyebrow}
          </span>
        </div>

        {/* 12-Column Above-the-Fold Split Hero Stage */}
        <div className="mt-7 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Editorial Headline, Executive Copy & Primary CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-ink italic"
              className="font-display text-[clamp(2.25rem,4.25vw,4.05rem)] font-normal leading-[1.09] tracking-[-0.02em] text-ink"
            />

            <ScrollReveal delay={0.1} className="max-w-2xl space-y-3.5 text-[15px] leading-relaxed text-slate-sage sm:text-[17px]">
              {hero.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={0.16} className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "#contact")}
                className="gvs-shadow-sm inline-flex min-h-[48px] items-center gap-2.5 bg-forest px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald"
              >
                <TextRoll text={hero.primaryCtaLabel} />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                onClick={(e) => handleAnchor(e, "#solutions")}
                className="gvs-shadow-sm inline-flex min-h-[48px] items-center gap-2 border border-hairline bg-pure px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <TextRoll text={hero.secondaryCtaLabel} />
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>

          {/* Right: Live Three.js PBR Architectural Monolith Vitrine */}
          <ScrollReveal delay={0.14} className="lg:col-span-5">
            <div className="gvs-shadow-md relative border border-hairline bg-pure/85">
              <CornerJoints />
              <DiagonalCornerGuides className="opacity-[0.14]" />
              <ArchitecturalMonolith3D />
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Core Positioning Pillars Strip */}
        <ScrollReveal delay={0.18} className="relative mt-10 lg:mt-14">
          <CornerJoints />
          <FlashlightGroup className="gvs-shadow-sm grid grid-cols-2 border border-hairline bg-pure sm:grid-cols-4 sm:divide-x sm:divide-hairline">
            {hero.pillars.map((pillar, idx) => (
              <FlashlightCard
                key={pillar.label}
                className="border-b border-hairline p-4 odd:border-e sm:border-b-0 sm:odd:border-e-0 sm:p-5"
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-leaf">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-1.5 font-display text-lg text-ink sm:text-xl">
                  {pillar.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-sage">
                  {pillar.detail}
                </p>
              </FlashlightCard>
            ))}
          </FlashlightGroup>
        </ScrollReveal>

        {/* Scroll-Linked Architectural Atrium Frame */}
        <motion.div
          ref={cinemaRef}
          style={prefersReducedMotion ? undefined : { scale: frameScale }}
          className="gvs-shadow-lg relative mt-8 overflow-hidden border border-hairline bg-mist will-change-transform sm:mt-12"
        >
          <DiagonalCornerGuides tone="light" />
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[21/9]">
            {showVideo ? (
              <motion.div
                style={{ y: innerY }}
                className="h-[108%] w-full -translate-y-[4%] will-change-transform"
              >
                <video
                  ref={videoRef}
                  key={activeVideoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  data-animation-active={videoInView ? "true" : "false"}
                  poster="/images/hero-atrium.jpg"
                  aria-label="Sunlit corporate advisory headquarters atrium in travertine limestone and blackened steel"
                  className="h-full w-full object-cover"
                >
                  <source src={activeVideoSrc} type="video/mp4" />
                </video>
              </motion.div>
            ) : (
              <motion.div
                style={prefersReducedMotion ? undefined : { y: innerY }}
                className="h-[108%] w-full -translate-y-[4%] will-change-transform"
              >
                <Image
                  src="/images/hero-atrium.jpg"
                  alt="Sunlit corporate advisory headquarters atrium in travertine limestone and blackened steel"
                  width={1280}
                  height={720}
                  priority
                  className="h-full w-full object-cover"
                />
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Monochrome Discipline Marquee Ribbon */}
      <CapabilitiesRibbon />
    </section>
  );
}
