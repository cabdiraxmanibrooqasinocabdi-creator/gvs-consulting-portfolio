"use client";

/**
 * Architectural structural container rails, corner registration joints,
 * and mirrored diagonal corner guides inspired by editorial monographs
 * (MengTo/Skills: container-lines, align-diagonal-guides, number-details).
 */

export function ArchitecturalRails() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden min-[1380px]:block"
    >
      <div className="mx-auto h-full max-w-editorial border-x border-ink/[0.07]" />
    </div>
  );
}

interface CornerJointsProps {
  tone?: "dark" | "light";
}

export function CornerJoints({ tone = "dark" }: CornerJointsProps) {
  const colorClass =
    tone === "light"
      ? "border-canvas/70 bg-forest"
      : "border-forest/55 bg-canvas";

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[3px] -top-[3px] z-10 h-[6px] w-[6px] border ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-[3px] -top-[3px] z-10 h-[6px] w-[6px] border ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[3px] -left-[3px] z-10 h-[6px] w-[6px] border ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[3px] -right-[3px] z-10 h-[6px] w-[6px] border ${colorClass}`}
      />
    </>
  );
}

interface DiagonalCornerGuidesProps {
  tone?: "dark" | "light";
  className?: string;
}

export function DiagonalCornerGuides({
  tone = "dark",
  className = "",
}: DiagonalCornerGuidesProps) {
  const colorClass = tone === "light" ? "text-canvas" : "text-ink";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 opacity-25 ${colorClass} ${className}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="absolute left-3 top-3"
      >
        <path d="M1 17L17 1" stroke="currentColor" strokeWidth="1" />
        <path d="M1 1H7M1 1V7" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="absolute right-3 top-3"
      >
        <path d="M17 17L1 1" stroke="currentColor" strokeWidth="1" />
        <path d="M17 1H11M17 1V7" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="absolute bottom-3 left-3"
      >
        <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1" />
        <path d="M1 17H7M1 17V11" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="absolute bottom-3 right-3"
      >
        <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1" />
        <path d="M17 17H11M17 17V11" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
