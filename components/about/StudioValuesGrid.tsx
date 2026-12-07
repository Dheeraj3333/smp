import { studioValues } from "@/lib/data/team";

export function StudioValuesGrid() {
  return (
    <div className="flex flex-col gap-8 py-16 border-t border-[#0A0A0A]/10">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          OUR PRINCIPLES
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0A0A0A]">
          HOW WE OPERATE
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {studioValues.map((val) => (
          <div
            key={val.number}
            className="p-8 rounded-2xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10 flex flex-col gap-4"
          >
            <span className="font-mono text-2xl font-bold text-[#0A0A0A]">
              {val.number}
            </span>
            <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
              {val.title}
            </h3>
            <p className="text-sm text-[#77756D] leading-relaxed">
              {val.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
