"use client";

import { useState } from "react";
import { EngagementCard } from "@/components/EngagementCard";
import { EngagementDrawer } from "@/components/EngagementDrawer";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import type { Engagement } from "@/types/gvs";

interface EngagementSectionProps {
  title: string;
  intro: string;
  illustrativeDisclosure: string;
  items: readonly Engagement[];
  hasHotelVideo?: boolean;
  hasTransportVideo?: boolean;
}

export function EngagementSection({
  title,
  intro,
  illustrativeDisclosure,
  items,
  hasHotelVideo = false,
  hasTransportVideo = false,
}: EngagementSectionProps) {
  const publishedItems = items.filter((item) => item.isPublished);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = publishedItems.findIndex(
    (item) => item.id === selectedId
  );
  const selectedEngagement =
    selectedIndex >= 0 ? publishedItems[selectedIndex]! : null;

  const handleNext = () => {
    if (publishedItems.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % publishedItems.length;
    setSelectedId(publishedItems[nextIdx]!.id);
  };

  const handlePrevious = () => {
    if (publishedItems.length === 0 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + publishedItems.length) % publishedItems.length;
    setSelectedId(publishedItems[prevIdx]!.id);
  };

  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      className="border-t border-hairline bg-mist/60 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 sm:mb-12">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-leaf">
            <span className="font-semibold text-forest">02</span>
            <span>—</span>
            <h2
              id="engagements-heading"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest"
            >
              {title}
            </h2>
          </div>

          <MaskedSplitHeadline
            as="p"
            lines={[intro]}
            splitBy="lines"
            className="gvs-book-indent max-w-5xl font-display text-[clamp(1.65rem,3.1vw,2.75rem)] font-normal leading-[1.2] text-ink"
          />

          <p className="mt-4 font-mono text-[11px] text-slate-sage">
            {illustrativeDisclosure}
          </p>
        </div>

        {/* Full-Width Alternating Editorial Folios */}
        <div className="space-y-6 lg:space-y-10 border-x border-b border-hairline">
          {publishedItems.map((engagement, idx) => (
            <EngagementCard
              key={engagement.id}
              engagement={engagement}
              index={idx}
              hasHotelVideo={hasHotelVideo}
              hasTransportVideo={hasTransportVideo}
              onSelect={(selected) => setSelectedId(selected.id)}
            />
          ))}
        </div>
      </div>

      <EngagementDrawer
        engagement={selectedEngagement}
        totalCount={publishedItems.length}
        hasHotelVideo={hasHotelVideo}
        hasTransportVideo={hasTransportVideo}
        onClose={() => setSelectedId(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </section>
  );
}
