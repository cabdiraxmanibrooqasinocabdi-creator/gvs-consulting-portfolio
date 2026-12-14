"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { TextRoll } from "@/components/TextRoll";
import { useMediaCapability } from "@/hooks/useMediaCapability";
import { SURFACE_INVALIDATE_EVENT } from "@/hooks/useSurfaceTheme";
import type { HeroContent, ImageAssetRef } from "@/types/gvs";

interface HeroSectionProps {
  hero: HeroContent;
  monochromePortrait?: ImageAssetRef;
  editorialPortrait?: ImageAssetRef;
  principalName?: string;
}

const FLOATING_MANDATE_TILES = [
  {
    code: "FIG. 01",
    label: "CAPACITY",
    detail: "FULFILLMENT ARCHITECTURE",
    posClass: "left-[4%] top-[16%] -rotate-6",
    depth: 16,
  },
  {
    code: "FIG. 02",
    label: "OFFERS",
    detail: "COMMERCIAL STRUCTURING",
    posClass: "left-[17%] top-[13%] rotate-3",
    depth: 24,
  },
  {
    code: "FIG. 03",
    label: "WORKFLOWS",
    detail: "MODERN SYSTEMS",
    posClass: "right-[17%] top-[14%] -rotate-3",
    depth: 20,
  },
  {
    code: "FIG. 04",
    label: "DISCRETION",
    detail: "NDA ADVISORY",
    posClass: "right-[4%] top-[17%] rotate-6",
    depth: 14,
  },
] as const;

const LIGHT_BREAK_PILLARS = [
  "CAPACITY ARCHITECTURE",
  "OFFER STRUCTURING",
  "MODERN WORKFLOWS",
  "EXECUTIVE ADVISORY",
  "NDA CONFIDENTIALITY",
] as const;

function FloatingMandateTile({
  tile,
  smoothMouseX,
  smoothMouseY,
}: {
  tile: (typeof FLOATING_MANDATE_TILES)[number];
  smoothMouseX: ReturnType<typeof useSpring>;
  smoothMouseY: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smoothMouseX, (val) => val * tile.depth);
  const y = useTransform(smoothMouseY, (val) => val * tile.depth);

  return (
    <motion.div
      style={{ x, y }}
      className={`absolute z-10 hidden w-36 flex-col justify-between border border-hairline bg-obsidian/[0.88] p-3 backdrop-blur-sm xl:flex ${tile.posClass}`}
    >
      <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.2em] text-stone">
        <span>{tile.code}</span>
        <span className="h-1.5 w-1.5 bg-gold" />
      </div>
      <div className="my-3 font-sans text-xs font-extrabold tracking-[0.08em] text-ivory">
        {tile.label}
      </div>
      <div className="font-mono text-[8px] tracking-[0.16em] text-gold/85">
        {tile.detail}
      </div>
    </motion.div>
  );
}

export function HeroSection({
  hero,
  monochromePortrait,
  editorialPortrait,
  principalName,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isTallTabletPlus, isLargeDesktop, isDesktopFinePointer } =
    useMediaCapability();
  const enablePinnedMorph = Boolean(isTallTabletPlus && !prefersReducedMotion);
  const enableMouseParallax = Boolean(
    isLargeDesktop && isDesktopFinePointer && !prefersReducedMotion
  );

  const [selectedFocusId, setSelectedFocusId] = useState<string>(
    hero.focusOptions[0]?.id ?? "capacity"
  );

  const activeFocus =
    hero.focusOptions.find((f) => f.id === selectedFocusId) ??
    hero.focusOptions[0];

  const trackRef = useRef<HTMLElement>(null);
  const lightStatementRef = useRef<HTMLDivElement>(null);

  // GPU MotionValue mouse parallax (zero React state re-renders on hover)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!enableMouseParallax) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // 01A Dark Hero fades and subtly recedes as Warm Ivory sweeps up
  const darkHeroScale = useTransform(smoothProgress, [0.15, 0.68], [1, 0.94]);
  const darkHeroOpacity = useTransform(smoothProgress, [0.15, 0.68], [1, 0.28]);
  const darkHeroY = useTransform(smoothProgress, [0.15, 0.68], [0, -24]);

  // 01B Warm Ivory clip-path wipes smoothly bottom-to-top from 0.20 -> 0.70
  const lightClipPath = useTransform(smoothProgress, (val) => {
    const t = Math.max(0, Math.min(1, (val - 0.2) / 0.5));
    const topInsetPct = (1 - t) * 100;
    return `inset(${topInsetPct.toFixed(2)}% 0% 0% 0%)`;
  });

  // Sync light-surface dataset & inert attribute for exact theme inversion & keyboard correctness
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const el = lightStatementRef.current;
    if (!el) return;

    if (!enablePinnedMorph) {
      if (el.dataset.clipTopPct !== "0") {
        el.dataset.clipTopPct = "0";
        el.inert = false;
        window.dispatchEvent(new CustomEvent(SURFACE_INVALIDATE_EVENT));
      }
      return;
    }

    const t = Math.max(0, Math.min(1, (latest - 0.2) / 0.5));
    const clipTopPct = Math.round((1 - t) * 100);
    const prevPct = Number(el.dataset.clipTopPct ?? "100");
    el.dataset.clipTopPct = String(clipTopPct);
    el.inert = clipTopPct > 88;

    if (Math.abs(prevPct - clipTopPct) >= 2) {
      window.dispatchEvent(new CustomEvent(SURFACE_INVALIDATE_EVENT));
    }
  });

  useEffect(() => {
    const el = lightStatementRef.current;
    if (!el) return;
    if (!enablePinnedMorph) {
      el.dataset.clipTopPct = "0";
      el.inert = false;
    } else {
      el.dataset.clipTopPct = "100";
      el.inert = true;
    }
    window.dispatchEvent(new CustomEvent(SURFACE_INVALIDATE_EVENT));
  }, [enablePinnedMorph]);

  return (
    <section
      id="overview"
      ref={trackRef}
      aria-labelledby="hero-heading"
      className={enablePinnedMorph ? "relative min-h-[240svh]" : "relative"}
    >
      <div
        className={
          enablePinnedMorph
            ? "sticky top-0 h-[100svh] w-full overflow-hidden border-b border-hairline bg-obsidian"
            : "relative"
        }
      >
        {/* ===================================================================
            01A · FULL-VIEWPORT MATTE BLACK PORTRAIT HERO
           =================================================================== */}
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            enablePinnedMorph
              ? {
                  scale: darkHeroScale,
                  opacity: darkHeroOpacity,
                  y: darkHeroY,
                }
              : undefined
          }
          className={`gvs-grid-bg relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-hairline bg-obsidian px-6 pb-10 pt-20 sm:px-10 sm:pt-24 lg:px-12 lg:pb-16 xl:px-14 ${
            enablePinnedMorph ? "h-[100svh] border-b-0 will-change-transform" : ""
          }`}
        >
          <PerspectiveGrid variant="hero" />

          {/* Warm champagne-gold ambient radial halo behind centered portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(229,200,120,0.18),rgba(229,200,120,0.04)_38%,transparent_68%)]"
          />

          {/* Centered Portrait Emerging Seamlessly From Matte Black Canvas */}
          {monochromePortrait && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 top-[10%] flex items-end justify-center overflow-hidden"
            >
              <div
                className="relative h-full w-full max-w-[680px]"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 68% 78% at 50% 48%, black 38%, transparent 86%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 78% at 50% 48%, black 38%, transparent 86%)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={monochromePortrait.src}
                  alt=""
                  width={monochromePortrait.width}
                  height={monochromePortrait.height}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top opacity-80 contrast-125 grayscale"
                />
              </div>
            </div>
          )}

          {/* Subtle Floating Obsidian & Gold Mandate Plates (Large Desktop Fine Pointer) */}
          <div aria-hidden="true" className="pointer-events-none">
            {FLOATING_MANDATE_TILES.map((tile) => (
              <FloatingMandateTile
                key={tile.code}
                tile={tile}
                smoothMouseX={smoothMouseX}
                smoothMouseY={smoothMouseY}
              />
            ))}
          </div>

          {/* Top Bar Inside Stage: Focus Switcher */}
          <div className="relative z-20 mx-auto flex w-full max-w-editorial flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Practice discipline focus"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {hero.focusOptions.map((option) => {
                const isSelected = option.id === activeFocus?.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedFocusId(option.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[36px] font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      isSelected ? "text-ivory" : "text-stone hover:text-gold"
                    }`}
                  >
                    {isSelected ? (
                      <span>
                        <span className="text-gold">[ </span>
                        {option.label}
                        <span className="text-gold"> ]</span>
                      </span>
                    ) : (
                      <span>/ {option.label}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/90">
              {activeFocus?.detail}
            </p>
          </div>

          {/* Centerpiece: Colossal Brand Display Slashing Across Portrait */}
          <div className="relative z-20 mx-auto my-auto w-full max-w-editorial py-8 lg:py-10">
            <div className="relative mx-auto max-w-6xl px-3 py-5 sm:px-6">
              {/* Corner Framing Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-gold/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-gold/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-gold/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold/65"
              />

              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.26em] text-gold sm:text-[11px]">
                {hero.eyebrow}
              </p>

              <MaskedSplitHeadline
                as="h1"
                id="hero-heading"
                lines={["GVS", "CONSULTING"]}
                accentWord="CONSULTING"
                accentClassName="text-gold"
                splitBy="chars"
                immediate
                delay={0.08}
                className="font-sans text-[clamp(2.35rem,7.8vw,7.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ivory drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                <span>
                  [ 01 / {principalName?.toUpperCase() || "PRINCIPAL ADVISORY"} ·
                  STOCKHOLM ]
                </span>
                <span className="text-gold">TRADITIONAL × MODERN SOLUTIONS</span>
              </div>
            </div>
          </div>

          {/* Bottom Anchor Row: Core Thesis + Dual Architectural CTAs */}
          <div className="relative z-20 mx-auto grid w-full max-w-editorial grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-serif text-xl font-normal leading-[1.15] text-ivory sm:text-2xl xl:text-3xl">
                {hero.headlinePrimary}{" "}
                <span className="text-gold">{hero.headlineAccent}</span>
              </p>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-ivory/80 sm:text-sm">
                {hero.subheadline}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-7 lg:justify-end">
              <MagneticButton>
                <a
                  href="#engagements"
                  data-reticle-box
                  data-cursor-label="CHAPTER 02"
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-ivory bg-ivory px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-obsidian transition-colors hover:border-gold hover:bg-gold sm:w-auto sm:whitespace-nowrap xl:px-6 xl:text-[11px] xl:tracking-[0.2em]"
                >
                  <TextRoll text={hero.secondaryCtaLabel} />
                  <ArrowDown
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  data-reticle-box
                  data-cursor-label="START BRIEF"
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-gold/60 bg-obsidian/85 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-obsidian sm:w-auto sm:whitespace-nowrap xl:px-6 xl:text-[11px] xl:tracking-[0.2em]"
                >
                  <TextRoll text={hero.primaryCtaLabel} />
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Subtle Animated Vertical Scroll Cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          >
            <div className="gvs-scroll-cue-line">
              <i />
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            01B · STARK WARM IVORY LIGHT-MODE ARCHITECTURAL WIPED STATEMENT
           =================================================================== */}
        <motion.div
          id="light-statement"
          ref={lightStatementRef}
          data-light-surface="true"
          data-clip-top-pct="0"
          style={
            enablePinnedMorph
              ? { clipPath: lightClipPath }
              : undefined
          }
          className={`flex flex-col justify-between overflow-hidden bg-ivory px-6 pb-14 pt-20 text-obsidian sm:px-10 sm:pt-24 lg:px-12 lg:pb-20 xl:px-14 ${
            enablePinnedMorph
              ? "absolute inset-0 z-30 h-[100svh] will-change-[clip-path]"
              : "relative min-h-[82svh] border-b border-obsidian/15"
          }`}
        >
          {/* Subtle drafting grid on Warm Ivory */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(10,10,10,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.05) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
            }}
          />

          {/* Top Row: Thesis Left + Advisory Pillars Right */}
          <div className="relative z-20 mx-auto grid w-full max-w-editorial grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <p className="font-sans text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-obsidian sm:text-4xl">
                Traditional judgment.
                <br />
                Modern execution.
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-obsidian/75">
                Project-based consulting for founders and private principals —
                structured to resolve constraints, never extend retainers.
              </p>
            </div>

            <ul className="flex flex-col items-start gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-obsidian sm:items-end">
              {LIGHT_BREAK_PILLARS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 bg-gold-muted"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Monolith Dark Portrait + Mix-Blend-Difference Colossal Headline */}
          {editorialPortrait && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 top-[14%] z-10 flex items-end justify-center overflow-hidden"
            >
              <div className="relative h-full w-full max-w-[460px] sm:max-w-[540px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={editorialPortrait.src}
                  alt=""
                  width={editorialPortrait.width}
                  height={editorialPortrait.height}
                  decoding="async"
                  className="h-full w-full object-cover object-top contrast-125 grayscale"
                  style={{
                    maskImage:
                      "linear-gradient(to top, black 72%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, black 72%, transparent 100%)",
                  }}
                />
              </div>
            </div>
          )}

          <div className="relative z-20 mx-auto my-auto w-full max-w-editorial py-16 text-center mix-blend-difference">
            <p className="font-sans text-[clamp(2.65rem,9.6vw,9.25rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ivory">
              PRIVATE ADVISORY
            </p>
          </div>

          {/* Bottom Anchor Strip inside Light Break */}
          <div className="relative z-20 mx-auto flex w-full max-w-editorial flex-wrap items-center justify-between gap-4 border-t border-obsidian/15 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-obsidian/75">
            <span>GVS CONSULTING · SPÅNGA, STOCKHOLM</span>
            <span>NDA CONFIDENTIALITY · PROJECT-BASED MANDATES</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
