import type { ResumeEntry } from "@/types/gvs";

interface ResumeTimelineProps {
  entries: readonly ResumeEntry[];
  unavailableNotice: string;
}

/**
 * Displays chronological career and academic entries cleanly without trailing
 * dashes when an entry uses a single stage label (e.g., "Present", "Prior", "Degree", "Diploma").
 */
export function ResumeTimeline({
  entries,
  unavailableNotice,
}: ResumeTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="border border-hairline bg-obsidian/70 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
          EXECUTIVE CHRONOLOGY
        </p>
        <p className="mt-2 text-sm leading-relaxed text-stone">
          {unavailableNotice}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
        EXPERIENCE & ACADEMIC FOUNDATION
      </h3>
      <ol className="divide-y divide-hairline border-y border-hairline">
        {entries.map((entry) => {
          const periodLabel =
            entry.endYear && entry.endYear !== entry.startYear
              ? `${entry.startYear} — ${entry.endYear}`
              : entry.startYear;

          return (
            <li
              key={`${entry.startYear}-${entry.role}-${entry.organizationOrSector}`}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-gold sm:col-span-3">
                {periodLabel}
              </div>
              <div className="sm:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h4 className="font-serif text-xl text-ivory">{entry.role}</h4>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                    {entry.organizationOrSector}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">
                  {entry.summary}
                </p>
                {entry.verifiedImpact && (
                  <p className="mt-1.5 font-mono text-[11px] text-gold-highlight">
                    {entry.verifiedImpact}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
