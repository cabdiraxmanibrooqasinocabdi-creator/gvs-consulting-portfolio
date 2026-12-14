"use client";

import type { Engagement } from "@/types/gvs";

interface EngagementPlateProps {
  engagement: Engagement;
  className?: string;
  showCaption?: boolean;
  interactiveCursor?: boolean;
}

/**
 * Renders the owner's engagement photography with FIG. caption, desktop height clamp
 * for comfortable 100svh stacking, and global `[data-cursor-label]` reticle support.
 */
export function EngagementPlate({
  engagement,
  className = "",
  showCaption = true,
  interactiveCursor = true,
}: EngagementPlateProps) {
  const plateCursor = interactiveCursor ? "OPEN BRIEF →" : undefined;

  if (engagement.coverImage) {
    return (
      <div className={className}>
        {showCaption && (
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            <span>
              FIG. {engagement.caseNumber.replace("CASE ", "").split(" ")[0]} —{" "}
              <span className="text-ivory/85">{engagement.sector}</span>
            </span>
            <span className="text-gold">{engagement.category}</span>
          </div>
        )}

        <div
          data-cursor-label={plateCursor}
          className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-elevated transition-colors duration-300 group-hover/plate:border-gold lg:aspect-auto lg:h-[min(48svh,440px)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={engagement.coverImage.src}
            alt={engagement.coverImage.alt}
            width={engagement.coverImage.width}
            height={engagement.coverImage.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/plate:scale-[1.03]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent"
          />

          {/* Subtle corner fallback cue for touch / reduced motion / non-desktop */}
          {interactiveCursor && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 border border-gold/60 bg-obsidian/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold opacity-90 transition-opacity duration-300 group-hover/plate:opacity-100 lg:opacity-0 lg:group-hover/plate:opacity-100"
            >
              <span className="h-1.5 w-1.5 bg-gold" />
              <span>Open Brief →</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      data-cursor-label={plateCursor}
      className={`border border-hairline bg-elevated p-8 ${className}`}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
        {engagement.caseNumber}
      </p>
      <p className="mt-2 font-serif text-2xl text-ivory">
        {engagement.headline}
      </p>
    </div>
  );
}
