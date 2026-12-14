"use client";

interface ViewportFrameProps {
  isTopLight?: boolean;
  isBottomLight?: boolean;
}

/**
 * Architectural perimeter framing with surface-aware top/bottom corner brackets
 * matching matte-black & champagne-gold over obsidian, or sharp ink over Warm Ivory.
 */
export function ViewportFrame({
  isTopLight = false,
  isBottomLight = false,
}: ViewportFrameProps) {
  const topBracketColor = isTopLight
    ? "border-[#0A0A0A]/30"
    : "border-gold/30";
  const bottomBracketColor = isBottomLight
    ? "border-[#0A0A0A]/30"
    : "border-gold/30";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] hidden lg:block select-none"
    >
      {/* Top-Left corner bracket */}
      <span
        className={`absolute left-5 top-[72px] h-3.5 w-3.5 border-l border-t transition-colors duration-300 ${topBracketColor}`}
      />
      {/* Top-Right corner bracket */}
      <span
        className={`absolute right-5 top-[72px] h-3.5 w-3.5 border-r border-t transition-colors duration-300 ${topBracketColor}`}
      />
      {/* Bottom-Left corner bracket */}
      <span
        className={`absolute bottom-5 left-5 h-3.5 w-3.5 border-b border-l transition-colors duration-300 ${bottomBracketColor}`}
      />
      {/* Bottom-Right corner bracket */}
      <span
        className={`absolute bottom-5 right-5 h-3.5 w-3.5 border-b border-r transition-colors duration-300 ${bottomBracketColor}`}
      />
    </div>
  );
}
