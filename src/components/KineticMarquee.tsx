"use client";

interface KineticMarqueeProps {
  items: readonly string[];
  className?: string;
}

export function KineticMarquee({ items, className = "" }: KineticMarqueeProps) {
  return (
    <div
      dir="ltr"
      className={`w-full overflow-hidden border-y border-canvas/15 py-4 gvs-marquee-mask ${className}`}
    >
      <div className="gvs-marquee-track">
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-8 pe-8"
          >
            {items.map((item) => (
              <span
                key={`${loopIndex}-${item}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-canvas/85"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#C8CAC6]">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
