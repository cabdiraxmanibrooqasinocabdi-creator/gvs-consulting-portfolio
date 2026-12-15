"use client";

import { ArrowRight } from "lucide-react";
import { CurtainImage } from "@/components/CurtainImage";
import { EngagementPlate } from "@/components/EngagementPlate";
import { useLanguage } from "@/components/LanguageProvider";
import type { Engagement } from "@/types/gvs";

interface EngagementCardProps {
  engagement: Engagement;
  index: number;
  hasHotelVideo?: boolean;
  hasTransportVideo?: boolean;
  onSelect: (engagement: Engagement) => void;
}

/**
 * Full-width alternating editorial diptych board with top folio index strip,
 * desktop sticky-layer stacking depth, and unclipped geometry for Systems Blueprint.
 */
export function EngagementCard({
  engagement,
  index,
  hasHotelVideo = false,
  hasTransportVideo = false,
  onSelect,
}: EngagementCardProps) {
  const { ui } = useLanguage();
  const reverse = index % 2 === 1;
  const isBlueprint = engagement.plateType === "software-systems";

  return (
    <article
      style={{ top: `${74 + index * 16}px` }}
      className="group border-t border-hairline bg-pure shadow-[0_-8px_28px_rgba(18,56,40,0.04)] lg:sticky"
    >
      {/* Tactile Editorial Folio Tab Strip */}
      <div className="flex items-center justify-between border-b border-hairline bg-mist/75 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8">
        <span className="font-semibold text-forest">
          {engagement.caseNumber} — {engagement.sector}
        </span>
        <span className="text-slate-sage">{engagement.shortLabel}</span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* 7-Column Visual / Technical Plate */}
        <div
          className={`border-b border-hairline lg:col-span-7 lg:border-b-0 ${
            reverse ? "lg:order-2 lg:border-s" : "lg:order-1 lg:border-e"
          }`}
        >
          {isBlueprint ? (
            <div className="w-full lg:h-full">
              <EngagementPlate
                plateType={engagement.plateType}
                coverImage={engagement.coverImage}
                label={engagement.sector}
              />
            </div>
          ) : (
            <CurtainImage
              delay={Math.min(index * 0.06, 0.2)}
              className="aspect-[4/3] w-full"
            >
              <EngagementPlate
                plateType={engagement.plateType}
                coverImage={engagement.coverImage}
                label={engagement.sector}
                hasHotelVideo={hasHotelVideo}
                hasTransportVideo={hasTransportVideo}
              />
            </CurtainImage>
          )}
        </div>

        {/* 5-Column Editorial Monograph Sheet */}
        <div
          className={`flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10 ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-leaf">
                {engagement.category}
              </span>
            </div>

            <h3 className="mt-5 sm:mt-7 font-display text-2xl sm:text-3xl lg:text-[2.05rem] leading-[1.12] text-ink transition-colors group-hover:text-forest">
              {engagement.headline}
            </h3>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-sage">
              {engagement.summary}
            </p>

            <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-xs sm:text-sm text-ink">
              {engagement.deliverables.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-leaf">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-sage">
              {engagement.engagementType}
            </span>
            <button
              type="button"
              onClick={() => onSelect(engagement)}
              className="inline-flex min-h-[42px] items-center gap-2 border-b border-forest/35 pb-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest"
            >
              <span>{ui.drawer.viewCaseStudy}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
