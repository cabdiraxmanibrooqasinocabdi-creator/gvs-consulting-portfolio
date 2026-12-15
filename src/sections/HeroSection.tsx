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
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { HeroContent } from "@/types/gvs";

interface HeroSectionProps {
  hero: HeroContent;
  hasPortraitVideo?: boolean;
}

/**
 * Phone-first editorial hero with monumental serif masthead, 1px ledger bar,
 * asymmetric headline + summary columns, and scroll-linked cinema strip
 * (using portrait framing on narrow phones when available, widescreen on desktop).
 */
export function HeroSection({
  hero,
  hasPortraitVideo = false,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const cinemaRef = useRef<HTMLDivElement>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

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

  const activeVideoSrc =
    isMobileViewport && hasPortraitVideo
      ? "/videos/hero-portrait.mp4"
      : "/videos/hero-atrium.mp4";

  return (
    <section
      id="overview"
      aria-labelledby="hero-headline"
      className="bg-canvas pt-[76px] pb-10 sm:pt-24 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        {/* Monumental Typographic Masthead */}
        <p
          dir="ltr"
          aria-hidden="true"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          className="text-[clamp(2.9rem,10.2vw,8.9rem)] font-normal leading-[0.88] tracking-[-0.03em] text-forest select-none"
        >
          GVS Consulting
        </p>

        {/* Crisp 1px Index Rule */}
        <div className="mt-3 sm:mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-b border-hairline py-2 sm:py-3 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-slate-sage">
          <span className="font-semibold text-forest">{hero.eyebrow}</span>
          <span className="hidden sm:inline">
            {hero.pillars.map((p) => p.label).join(" · ")}
          </span>
        </div>

        {/* Asymmetric 12-Column Editorial Composition — compact mobile vertical cadence */}
        <div className="mt-5 sm:mt-10 grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              splitBy="words"
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-forest italic"
              className="font-display text-[clamp(1.95rem,4.3vw,3.95rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-slate-sage">
              {hero.subheadline}
            </p>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "#contact")}
                className="inline-flex min-h-[44px] sm:min-h-[46px] items-center gap-2.5 bg-forest px-5 sm:px-6 py-2.5 font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald"
              >
                <TextRoll text={hero.primaryCtaLabel} />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#engagements"
                onClick={(e) => handleAnchor(e, "#engagements")}
                className="inline-flex min-h-[42px] items-center gap-2 border-b border-forest/35 pb-0.5 font-mono text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Sharp-Edged Cinema Strip — visible in first mobile viewport */}
        <motion.div
          ref={cinemaRef}
          style={prefersReducedMotion ? undefined : { scale: frameScale }}
          className="mt-6 sm:mt-12 overflow-hidden border border-hairline bg-mist will-change-transform"
        >
          <div className="relative aspect-[4/3] sm:aspect-[21/9] w-full overflow-hidden">
            {prefersReducedMotion ? (
              <Image
                src="/images/hero-atrium.jpg"
                alt="Sunlit Scandinavian travertine boutique hotel arrival with deep forest-green mullions and electric executive shuttle"
                width={1280}
                height={720}
                priority
                className="h-full w-full object-cover"
              />
            ) : (
              <motion.div
                style={{ y: innerY }}
                className="h-[108%] w-full -translate-y-[4%] will-change-transform"
              >
                <video
                  key={activeVideoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster="/images/hero-atrium.jpg"
                  aria-label="Morning Nordic sunlight across a travertine boutique hotel entrance and deep forest-green electric shuttle"
                  className="h-full w-full object-cover"
                >
                  <source src={activeVideoSrc} type="video/mp4" />
                </video>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
