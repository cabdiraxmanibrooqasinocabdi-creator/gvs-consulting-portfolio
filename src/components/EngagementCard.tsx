"use client";

import { ArrowUpRight } from "lucide-react";
import { CurtainImage } from "@/components/CurtainImage";
import { EngagementPlate } from "@/components/EngagementPlate";
import { useLanguage } from "@/components/LanguageProvider";
import { TiltGlarePlate } from "@/components/TiltGlarePlate";
import type { Engagement } from "@/types/gvs";

interface EngagementCardProps {
  engagement: Engagement;
  index: number;
  onSelect: (engagement: Engagement) => void;
}

export function EngagementCard({
  engagement,
  index,
  onSelect,
}: EngagementCardProps) {
  const { ui } = useLanguage();

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-pure p-5 sm:p-6 shadow-[0_8px_30px_rgba(18,56,40,0.04)] transition-all duration-300 hover:border-forest/35 hover:shadow-[0_18px_40px_rgba(18,56,40,0.08)]">
      <div>
        <TiltGlarePlate maxTilt={2.5} className="mb-5">
          <CurtainImage
            delay={Math.min(index * 0.08, 0.24)}
            className="aspect-[4/3] w-full rounded-xl border border-hairline"
          >
            <EngagementPlate
              plateType={engagement.plateType}
              coverImage={engagement.coverImage}
              label={engagement.sector}
            />
          </CurtainImage>
        </TiltGlarePlate>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-mint px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-forest">
            {engagement.sector}
          </span>
          <span className="font-mono text-[11px] text-slate-sage">
            {engagement.caseNumber}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-[1.75rem] leading-[1.15] text-ink transition-colors group-hover:text-forest">
          {engagement.headline}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-sage">
          {engagement.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-sage">
          {engagement.engagementType}
        </span>
        <button
          type="button"
          onClick={() => onSelect(engagement)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-mist px-4 py-1.5 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-canvas"
        >
          <span>{ui.drawer.viewCaseStudy}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
