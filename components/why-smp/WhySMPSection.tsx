import { CapabilityPillars } from "./CapabilityPillars";

export function WhySMPSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-[#0A0A0A] text-[#F3F1E8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C8FF3D]">
              05 / WHY SMP
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F3F1E8] mt-2 leading-[0.95]">
              ONE TEAM. <br />
              MULTIPLE CAPABILITIES. <br />
              ONE CLEAR OBJECTIVE.
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#A3A199] leading-relaxed">
              Traditional agencies hire vendors. Digital studios outsource film. We house strategy, creative, cinematic production, and software engineering under a single unified standard.
            </p>
          </div>
        </div>

        <CapabilityPillars />
      </div>
    </section>
  );
}
