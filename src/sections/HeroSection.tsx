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
import {
  CornerJoints,
  DiagonalCornerGuides,
} from "@/components/ArchitecturalFrame";
import {
  FlashlightCard,
  FlashlightGroup,
} from "@/components/FlashlightGroup";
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
 * Chapter 01 — Overview: Industry-agnostic institutional hero with positioning bar,
 * monumental typography, scroll-revealed narrative, and scroll-parallax architectural film.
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
      className="bg-canvas pb-12 pt-[78px] sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        {/* Institutional Masthead */}
        <p
          dir="ltr"
          aria-hidden="true"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          className="select-none text-[clamp(2.9rem,9.8vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.03em] text-forest"
        >
          GVS Consulting
        </p>

        {/* Positioning Ledger Rule */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-y border-hairline py-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-sage sm:mt-5 sm:py-3 sm:text-[11px] sm:tracking-[0.18em]">
          <span className="font-semibold text-forest">{hero.eyebrow}</span>
        </div>

        {/* Asymmetric Headline + Advisory Positioning Grid */}
        <div className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-ink italic"
              className="font-display text-[clamp(2.25rem,4.6vw,4.35rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink"
            />
          </div>

          <ScrollReveal delay={0.12} className="space-y-5 lg:col-span-5">
            <div className="space-y-3.5 text-[15px] leading-relaxed text-slate-sage sm:text-[17px]">
              {hero.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "#contact")}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-forest px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald"
              >
                <TextRoll text={hero.primaryCtaLabel} />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                onClick={(e) => handleAnchor(e, "#solutions")}
                className="inline-flex min-h-[46px] items-center gap-2 border border-hairline bg-pure px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <TextRoll text={hero.secondaryCtaLabel} />
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Core Positioning Pillars Strip */}
        <ScrollReveal delay={0.18} className="relative mt-10">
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
    </section>
  );
}
