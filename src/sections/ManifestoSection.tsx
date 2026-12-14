"use client";

import { KineticMarquee } from "@/components/KineticMarquee";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import type { ManifestoStatement } from "@/types/gvs";

interface ManifestoSectionProps {
  title: string;
  statements: readonly ManifestoStatement[];
  marqueeItems: readonly string[];
  showMarquee?: boolean;
}

export function ManifestoSection({
  title,
  statements,
  marqueeItems,
  showMarquee = true,
}: ManifestoSectionProps) {
  return (
    <section
      id="philosophy"
      data-forest-surface="true"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-forest py-20 text-canvas sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#98D4B4] mb-10">
          <span className="font-semibold">03</span>
          <span>—</span>
          <h2 id="philosophy-heading" className="font-mono text-xs uppercase tracking-[0.2em]">
            {title}
          </h2>
        </div>

        <div className="divide-y divide-canvas/15 border-t border-b border-canvas/15">
          {statements.map((statement, idx) => (
            <div
              key={statement.id}
              className="grid gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:items-baseline"
            >
              <span className="font-mono text-xs text-[#98D4B4] lg:col-span-2">
                0{idx + 1}
              </span>
              <div className="lg:col-span-10">
                <MaskedSplitHeadline
                  as="p"
                  lines={[statement.lead, statement.emphasis]}
                  accentWord={statement.emphasis}
                  accentClassName="text-[#B4E0C9] italic"
                  splitBy="lines"
                  className="font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-canvas"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {showMarquee && marqueeItems.length > 0 && (
        <KineticMarquee items={marqueeItems} className="mt-14" />
      )}
    </section>
  );
}
