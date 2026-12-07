interface CaseStudySectionProps {
  challenge: string;
  approach: string;
}

export function CaseStudySection({
  challenge,
  approach,
}: CaseStudySectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 py-8">
      <div className="flex flex-col gap-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          01 / THE CHALLENGE
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A]">
          Defining the Tension
        </h2>
        <p className="text-base md:text-lg text-[#77756D] leading-relaxed">
          {challenge}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          02 / THE APPROACH
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A]">
          Strategic Trajectory
        </h2>
        <p className="text-base md:text-lg text-[#77756D] leading-relaxed">
          {approach}
        </p>
      </div>
    </div>
  );
}
