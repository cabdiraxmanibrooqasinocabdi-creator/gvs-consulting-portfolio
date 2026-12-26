"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CapabilitiesRibbon } from "@/components/CapabilitiesRibbon";
import { FlutedGlassVeil } from "@/components/FlutedGlassVeil";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { HeroContent } from "@/types/gvs";

interface HeroSectionProps {
  hero: HeroContent;
  hasDesktopVideo?: boolean;
  hasPortraitVideo?: boolean;
}

/**
 * Chapter 01 — Overview (v13 Flagship):
 * Full-bleed 100svh architectural cinema Hero (desktop 16:9 & mobile 9:16) with
 * optical fluted-glass veil, monumental serif typography, scroll-linked aperture
 * compression, unboxed 4-column editorial positioning ledger, and discipline ribbon.
 */
export function HeroSection({
  hero,
  hasDesktopVideo = false,
  hasPortraitVideo = false,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const stageRef = useRef<HTMLDivElement>(null);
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
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);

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
    const stageEl = stageRef.current;
    if (!stageEl || !showVideo || typeof IntersectionObserver === "undefined") {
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

    observer.observe(stageEl);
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
      className="bg-canvas"
    >
      {/* Full-Bleed 100svh Architectural Cinema Stage */}
      <div
        ref={stageRef}
        data-forest-surface="true"
        data-fullbleed-dark="true"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-forest text-canvas"
      >
        {/* Background Full-Bleed Architectural Film / 35mm Still */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: mediaScale, y: mediaY }
          }
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          {showVideo ? (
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
              aria-label="Monolithic pale travertine limestone and blackened architectural steel headquarters atrium in northern daylight"
              className="h-full w-full object-cover brightness-[0.68] contrast-[1.06] saturate-[0.28]"
            >
              <source src={activeVideoSrc} type="video/mp4" />
            </video>
          ) : (
            <Image
              src="/images/hero-atrium.jpg"
              alt="Monolithic pale travertine limestone and blackened architectural steel headquarters atrium in northern daylight"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-[0.68] contrast-[1.06] saturate-[0.28]"
            />
          )}
        </motion.div>

        {/* Architectural Scrim ensuring >= 7:1 contrast across desktop & mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,14,16,0.72) 0%, rgba(13,14,16,0.38) 38%, rgba(13,14,16,0.78) 82%, rgba(13,14,16,0.92) 100%), linear-gradient(90deg, rgba(13,14,16,0.78) 0%, rgba(13,14,16,0.34) 55%, rgba(13,14,16,0.18) 100%)",
          }}
        />

        {/* Subtle Architectural Fluted-Glass Optical Refraction Edge */}
        <FlutedGlassVeil />

        {/* Foreground Editorial Monograph Composition */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: copyOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-editorial flex-1 flex-col justify-between px-5 pb-10 pt-[88px] sm:px-10 sm:pb-12 sm:pt-[104px] lg:px-12 lg:pb-14 lg:pt-[112px] xl:px-14"
        >
          {/* Top Ledger Line */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-canvas/20 pb-3.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#D4D6D2] sm:text-[10.5px]">
            <span className="font-semibold text-canvas">
              01 — GVS CONSULTING
            </span>
            <span>{hero.eyebrow}</span>
          </div>

          {/* Center-Lower Monumental Serif Headline */}
          <div className="my-auto py-8 sm:py-12">
            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-canvas italic"
              className="max-w-5xl font-display text-[clamp(2.55rem,6vw,5.65rem)] font-normal leading-[1.06] tracking-[-0.024em] text-canvas"
            />
          </div>

          {/* Bottom Editorial Ledger: Executive Positioning + Single-Row Desktop Actions */}
          <div className="grid gap-6 border-t border-canvas/20 pt-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <ScrollReveal
              delay={0.08}
              className="max-w-[34ch] space-y-3 text-[14px] leading-[1.65] text-[#E4E5E2] sm:max-w-none sm:text-[15.5px] lg:col-span-5"
            >
              {hero.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </ScrollReveal>

            <ScrollReveal
              delay={0.14}
              className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:flex-nowrap lg:justify-end"
            >
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "#contact")}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-canvas px-5 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-forest transition-colors hover:bg-mint sm:px-6 sm:text-[11px]"
              >
                <TextRoll text={hero.primaryCtaLabel} />
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                onClick={(e) => handleAnchor(e, "#solutions")}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap border border-canvas/35 bg-forest/40 px-5 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.13em] text-canvas backdrop-blur-sm transition-colors hover:border-canvas hover:bg-canvas/10 sm:text-[11px]"
              >
                <TextRoll text={hero.secondaryCtaLabel} />
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </motion.div>
      </div>

      {/* Unboxed 4-Column Architectural Positioning Ledger (Zero Card Chrome) */}
      <div className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-editorial px-5 sm:px-10 lg:px-12 xl:px-14">
          <div className="grid grid-cols-2 divide-y divide-hairline sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {hero.pillars.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.label}
                delay={idx * 0.05}
                className="py-6 pe-4 odd:pe-5 even:ps-4 sm:px-6 sm:py-8 sm:first:ps-0 sm:last:pe-0"
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display text-xl text-ink sm:text-2xl">
                  {pillar.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-sage sm:text-[13px]">
                  {pillar.detail}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Offscreen-Gated Monochrome Discipline Marquee Ribbon */}
      <CapabilitiesRibbon />
    </section>
  );
}
