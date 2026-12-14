"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { EngagementCard } from "@/components/EngagementCard";
import { EngagementDrawer } from "@/components/EngagementDrawer";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextRoll } from "@/components/TextRoll";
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
  const { scrollTo } = useSmoothScroll();
  const publishedItems = items.filter((item) => item.isPublished);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = publishedItems.findIndex(
    (item) => item.id === selectedId
  );
  const selectedEngagement =
    selectedIndex >= 0 ? publishedItems[selectedIndex] ?? null : null;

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

  const handleJump = (
    event: MouseEvent<HTMLAnchorElement>,
    engagementId: string
  ) => {
    event.preventDefault();
    scrollTo(`#engagement-${engagementId}`, { offset: -72 });
  };

  const hasIllustrative = publishedItems.some(
    (item) => item.publicationMode === "illustrative_scenario"
  );

  const [firstWord = "Selected", ...restWords] = title.split(" ");
  const secondLine = restWords.join(" ") || "Engagements";

  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      className="relative border-b border-hairline bg-obsidian py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        {/* Colossal Extra-Bold Monumental Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
              <span className="border border-hairline px-2 py-0.5">02</span>
              <span>ENGAGEMENTS</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="engagements-heading"
              lines={[firstWord, secondLine]}
              accentWord={secondLine}
              accentClassName="text-ivory"
              className="font-sans text-[clamp(2.05rem,6.6vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ivory"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone sm:text-base">
              {intro}
            </p>
          </div>
        </motion.div>

        {/* Full-Width Named Project Jump Strip (Desktop) + Authenticity Notice */}
        <div className="border-t border-hairline pt-6">
          <nav
            aria-label="Jump to engagement case"
            className="hidden grid-cols-4 gap-4 border-b border-hairline pb-5 lg:grid"
          >
            {publishedItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#engagement-${item.id}`}
                onClick={(e) => handleJump(e, item.id)}
                className="group flex min-h-[40px] items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-stone transition-colors hover:text-gold"
              >
                <span className="text-gold">0{idx + 1}</span>
                <span className="truncate">
                  <TextRoll text={item.shortLabel} />
                </span>
              </a>
            ))}
          </nav>

          {hasIllustrative && (
            <p className="mt-5 max-w-4xl font-mono text-[11px] leading-relaxed tracking-[0.06em] text-stone">
              <span className="text-gold">DISCLOSURE · </span>
              {illustrativeDisclosure}
            </p>
          )}
        </div>

        {/* Stacked Engagement Spreads */}
        <div className="mt-4">
          {publishedItems.map((engagement, index) => (
            <EngagementCard
              key={engagement.id}
              engagement={engagement}
              index={index}
              totalCount={publishedItems.length}
              onSelect={setSelectedId}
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
