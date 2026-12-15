"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
import type { HeroContent } from "@/types/gvs";

interface HeroSectionProps {
  hero: HeroContent;
}

/**
 * Editorial print-inspired hero: monumental typographic masthead,
 * structured index ledger, asymmetric headline + summary columns,
 * and full-width sharp-edged daylight atrium architectural film strip.
 */
export function HeroSection({ hero }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (
    event: MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    event.preventDefault();
    scrollTo(target, { offset: -68 });
    if (window.location.hash !== target) {
      window.history.pushState(null, "", target);
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="hero-headline"
      className="bg-canvas pt-20 pb-14 sm:pt-24 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        {/* Monumental Typographic Masthead (arboresens.fr scale) */}
        <p
          dir="ltr"
          aria-hidden="true"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          className="text-[clamp(3.3rem,10.2vw,8.9rem)] font-normal leading-[0.88] tracking-[-0.03em] text-forest select-none"
        >
          GVS Consulting
        </p>

        {/* Crisp 1px Index Rule */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-b border-hairline py-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-slate-sage">
          <span className="font-semibold text-forest">{hero.eyebrow}</span>
          <span>
            {hero.pillars.map((p) => p.label).join(" · ")}
          </span>
        </div>

        {/* Asymmetric 12-Column Editorial Composition */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <MaskedSplitHeadline
              as="h1"
              id="hero-headline"
              immediate
              splitBy="words"
              lines={[hero.headlinePrimary, hero.headlineAccent]}
              accentWord={hero.headlineAccent}
              accentClassName="text-forest italic"
              className="font-display text-[clamp(2.2rem,4.3vw,3.95rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-slate-sage">
              {hero.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "#contact")}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-forest px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-emerald"
              >
                <TextRoll text={hero.primaryCtaLabel} />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#engagements"
                onClick={(e) => handleAnchor(e, "#engagements")}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-forest/35 pb-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Sharp-Edged Cinema Strip */}
        <div className="mt-10 sm:mt-12 overflow-hidden border border-hairline bg-mist">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            {prefersReducedMotion ? (
              <Image
                src="/images/hero-atrium.jpg"
                alt="Sunlit modern white Scandinavian architectural atrium with indoor forest-green trees"
                width={1280}
                height={720}
                priority
                className="h-full w-full object-cover"
              />
            ) : (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="/images/hero-atrium.jpg"
                aria-label="Architectural sunlight moving gently across pale stone and indoor greenery"
                className="h-full w-full object-cover"
              >
                <source src="/videos/hero-atrium.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
