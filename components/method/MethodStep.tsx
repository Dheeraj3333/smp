import type { MethodStep as MethodStepType } from "@/lib/data/method";

interface MethodStepProps {
  step: MethodStepType;
}

export function MethodStep({ step }: MethodStepProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 md:py-10 border-t border-[#0A0A0A]/10 items-start">
      <div className="md:col-span-3 flex items-baseline gap-3">
        <span className="font-mono text-xl sm:text-2xl font-bold text-[#0A0A0A]">
          {step.number}
        </span>
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          {step.name}
        </span>
      </div>

      <div className="md:col-span-5 flex flex-col gap-2">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0A0A0A]">
          {step.title}
        </h3>
        <p className="text-sm md:text-base text-[#77756D] leading-relaxed">
          {step.description}
        </p>
      </div>

      <div className="md:col-span-4 flex flex-col gap-3 p-4 rounded-xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#0A0A0A] font-semibold">
          KEY OUTCOME
        </span>
        <p className="text-xs text-[#77756D] leading-relaxed">
          {step.keyOutcome}
        </p>
      </div>
    </div>
  );
}
