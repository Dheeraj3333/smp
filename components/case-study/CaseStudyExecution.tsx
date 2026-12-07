interface ExecutionGroup {
  title: string;
  points: string[];
}

interface CaseStudyExecutionProps {
  execution: ExecutionGroup[];
}

export function CaseStudyExecution({ execution }: CaseStudyExecutionProps) {
  return (
    <div className="flex flex-col gap-8 py-8 border-t border-[#0A0A0A]/10">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          03 / THE EXECUTION
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A]">
          Craft, Systems & Delivery
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {execution.map((group) => (
          <div
            key={group.title}
            className="p-6 md:p-8 rounded-2xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10 flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-[#0A0A0A]">
              {group.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {group.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-[#77756D] leading-relaxed"
                >
                  <span className="size-1.5 rounded-full bg-[#0A0A0A] mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
