interface Pillar {
  title: string;
  subtitle: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    title: "STRATEGY",
    subtitle: "Brand & Cultural Positioning",
    description:
      "Deep insight and audience psychology that ensures creative work isn't just aesthetic, but commercially explosive.",
  },
  {
    title: "CREATIVE",
    subtitle: "Narrative & Art Direction",
    description:
      "Original storytelling, screenwriting, and bold visual language designed to cut through saturated feeds.",
  },
  {
    title: "PRODUCTION",
    subtitle: "Cinema & Post Engineering",
    description:
      "Full-scale on-location cinematography, high-speed camera pursuit, and surgical DaVinci color and sound finishing.",
  },
  {
    title: "TECHNOLOGY",
    subtitle: "Next.js & Software Systems",
    description:
      "Ultra-fast web platforms, custom interactive motion, and full-stack software built with rock-solid engineering.",
  },
];

export function CapabilityPillars() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {pillars.map((pillar, index) => (
        <div
          key={pillar.title}
          className="p-8 rounded-2xl bg-[#1C1C1C] border border-white/10 flex flex-col justify-between min-h-[260px] group hover:border-[#C8FF3D]/50 transition-colors duration-300"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C8FF3D]">
              0{index + 1}
            </span>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F3F1E8]">
              {pillar.title}
            </h3>
            <span className="text-xs font-mono text-[#A3A199]">
              {pillar.subtitle}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#A3A199] leading-relaxed pt-4 border-t border-white/10">
            {pillar.description}
          </p>
        </div>
      ))}
    </div>
  );
}
