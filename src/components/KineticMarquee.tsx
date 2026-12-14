"use client";

interface KineticMarqueeProps {
  items: readonly string[];
  className?: string;
}

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  return (
    <div
      className={reverse ? "gvs-marquee-track-reverse" : "gvs-marquee-track"}
    >
      {[0, 1].map((loopIndex) => (
        <div
          key={loopIndex}
          aria-hidden={loopIndex === 1 ? true : undefined}
          className="flex shrink-0 items-center gap-8 pe-8"
        >
          {items.map((item) => (
            <span
              key={`${loopIndex}-${item}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-canvas/85"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#98D4B4]" aria-hidden="true" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function KineticMarquee({ items, className = "" }: KineticMarqueeProps) {
  return (
    <div
      dir="ltr"
      className={`w-full overflow-hidden border-y border-canvas/15 py-5 gvs-marquee-mask ${className}`}
    >
      <div className="space-y-3">
        <MarqueeTrack items={items} />
        <MarqueeTrack items={[...items].reverse()} reverse />
      </div>
    </div>
  );
}
