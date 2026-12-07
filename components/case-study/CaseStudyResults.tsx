import type { ProjectResult } from "@/lib/data/projects";

interface CaseStudyResultsProps {
  results: ProjectResult[];
}

export function CaseStudyResults({ results }: CaseStudyResultsProps) {
  return (
    <div className="flex flex-col gap-8 py-12 px-6 md:px-12 rounded-3xl bg-[#0A0A0A] text-[#F3F1E8]">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#C8FF3D]">
          04 / MEASURED IMPACT
        </span>
        <h2 className="font-display text-2xl md:text-4xl font-bold uppercase tracking-tight text-[#F3F1E8]">
          Tangible Results
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4">
        {results.map((result) => (
          <div
            key={result.label}
            className="flex flex-col gap-2 p-6 rounded-2xl bg-[#1C1C1C] border border-white/10"
          >
            <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#C8FF3D] tracking-tight leading-none">
              {result.value}
            </span>
            <span className="text-sm font-mono uppercase tracking-wider text-[#F3F1E8]/90 mt-1">
              {result.label}
            </span>
            {result.description && (
              <p className="text-xs text-[#A3A199] leading-relaxed">
                {result.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
