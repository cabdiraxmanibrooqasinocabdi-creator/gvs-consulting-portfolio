"use client";

import Image from "next/image";
import { CornerJoints } from "@/components/ArchitecturalFrame";
import { DitherInspectionPlate } from "@/components/DitherInspectionPlate";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollScrubbedPassage } from "@/components/ScrollScrubbedPassage";
import { ScrollHairline, ScrollReveal } from "@/components/ScrollReveal";
import type { AboutSectionContent } from "@/types/gvs";

interface AboutSectionProps {
  about: AboutSectionContent;
}

/**
 * Chapter 02 — About GVS: Establishes GVS Consulting's independent, industry-agnostic
 * mandate with exact founder-supplied positioning, boardroom architectural plate,
 * and 7-point operational identity ledger.
 */
export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-hairline bg-pure py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:items-end">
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
              className="font-display text-[clamp(2.05rem,4vw,3.55rem)] font-normal leading-[1.07] text-ink"
            />
          </div>

          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <p className="border-s-2 border-forest ps-4 text-sm leading-relaxed text-slate-sage sm:text-base">
              {about.paragraphs[0]}
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative & Executive Boardroom Architectural Frame */}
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

          {/* Right: 7-Action Identity Ledger & Unifying Institutional Plaque */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="gvs-shadow-sm relative border border-hairline bg-canvas p-6 sm:p-8">
              <CornerJoints />
              <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                {about.mandateHeading}
              </p>

              <ul>
                {about.mandateItems.map((item, idx) => (
                  <li key={item}>
                    <ScrollReveal
                      delay={idx * 0.045}
                      yOffset={14}
                      className="flex items-baseline gap-4 py-3.5"
                    >
                      <span className="font-mono text-xs text-leaf">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl text-ink sm:text-2xl">
                        {item}
                      </span>
                    </ScrollReveal>
                    {idx < about.mandateItems.length - 1 && (
                      <ScrollHairline delay={idx * 0.03} />
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <ScrollReveal delay={0.12}>
              <div
                data-forest-surface="true"
                className="gvs-shadow-md relative bg-forest p-7 text-canvas sm:p-9"
              >
                <CornerJoints tone="light" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D6D2]">
                  GVS CONSULTING · POSITIONING
                </span>
                <ScrollScrubbedPassage
                  text={about.unifyingMessage}
                  quotes
                  className="mt-3 font-display text-2xl leading-[1.22] text-canvas sm:text-[1.75rem]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
