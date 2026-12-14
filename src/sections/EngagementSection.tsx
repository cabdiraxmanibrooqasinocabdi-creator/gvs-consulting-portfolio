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
}

export function EngagementSection({
  title,
  intro,
  illustrativeDisclosure,
  items,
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
      className="border-t border-hairline bg-mist/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-leaf mb-3">
              <span className="font-semibold text-forest">02</span>
              <span>—</span>
              <span>{publishedItems[0]?.confidentialityStatus ?? "FOCUS"}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="engagements-heading"
              lines={[title]}
              className="font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-sage">
              {intro}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-sage/85">
              {illustrativeDisclosure}
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {publishedItems.map((engagement, idx) => (
            <EngagementCard
              key={engagement.id}
              engagement={engagement}
              index={idx}
              onSelect={(selected) => setSelectedId(selected.id)}
            />
          ))}
        </div>
      </div>

      <EngagementDrawer
        engagement={selectedEngagement}
        totalCount={publishedItems.length}
        onClose={() => setSelectedId(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </section>
  );
}
