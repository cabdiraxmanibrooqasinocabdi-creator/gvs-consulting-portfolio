"use client";

import Image from "next/image";
import { DitherInspectionPlate } from "@/components/DitherInspectionPlate";
import { ItalicSweepScrollText } from "@/components/ItalicSweepScrollText";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import type { AboutSectionContent } from "@/types/gvs";

interface AboutSectionProps {
  about: AboutSectionContent;
}

/**
 * Chapter 02 — About GVS (v13 Unboxed Monograph):
 * Asymmetric Swiss-editorial composition with boardroom blueprint inspection plate,
 * pure 1px hairline 7-point mandate ledger, and italic-sweeping positioning thesis.
 */
export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-pure py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
              <span className="font-semibold text-forest">02</span>
              <span>—</span>
              <span>{about.eyebrow}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="about-heading"
              lines={[about.title]}
              className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <p className="border-s-2 border-forest ps-5 text-base leading-relaxed text-slate-sage sm:text-[17px]">
              {about.paragraphs[0]}
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Narrative & Executive Boardroom Architectural Inspection Plate */}
          <div className="space-y-8 lg:col-span-6">
            <ScrollReveal className="space-y-4 text-base leading-relaxed text-slate-sage sm:text-[17px]">
              {about.paragraphs.slice(1).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </ScrollReveal>

            <DitherInspectionPlate className="aspect-[4/3] w-full">
              <Image
                src={about.boardroomImage.src}
                alt={about.boardroomImage.alt}
                width={about.boardroomImage.width}
                height={about.boardroomImage.height}
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-full w-full object-cover"
              />
            </DitherInspectionPlate>
          </div>

          {/* Right: Unboxed 7-Action Hairline Ledger & Italic-Sweep Positioning Thesis */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-6">
            <div className="border-t border-hairline-strong pt-6">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                {about.mandateHeading}
              </p>

              <ul>
                {about.mandateItems.map((item, idx) => (
                  <li key={item}>
                    <ScrollReveal
                      delay={idx * 0.04}
                      yOffset={12}
                      className="flex items-baseline gap-5 py-3.5"
                    >
                      <span className="font-mono text-xs text-leaf tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl text-ink sm:text-[1.65rem]">
                        {item}
                      </span>
                    </ScrollReveal>
                    {idx < about.mandateItems.length - 1 && (
                      <ScrollHairline delay={idx * 0.025} />
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Unboxed Architectural Positioning Statement */}
            <div className="border-t-2 border-forest pt-7">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-leaf">
                GVS CONSULTING · UNIFYING MANDATE
              </span>
              <ItalicSweepScrollText
                text={about.unifyingMessage}
                emphasisPhrases={[
                  "business challenges",
                  "uncovers opportunities",
                  "practical strategies and solutions",
                ]}
                quotes
                className="mt-4 font-display text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.2] text-ink"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
