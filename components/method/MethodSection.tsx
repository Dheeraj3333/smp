import { smpMethod } from "@/lib/data/method";
import { MethodStep } from "./MethodStep";

export function MethodSection() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
            04 / THE PROCESS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            THE SMP METHOD
          </h2>
          <p className="text-base sm:text-lg text-[#77756D] leading-relaxed pt-2">
            A battle-tested framework engineered to eliminate guesswork, accelerate production velocity, and guarantee measurable brand impact.
          </p>
        </div>

        <div className="flex flex-col">
          {smpMethod.map((step) => (
            <MethodStep key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
