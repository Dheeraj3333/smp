import { VideoShowcase } from "./VideoShowcase";
import { ShowreelMeta } from "./ShowreelMeta";
import { getR2VideoUrl } from "@/lib/config/r2";

export function ShowreelSection() {
  return (
    <section id="showreel" className="w-full py-16 md:py-24 bg-[#0A0A0A] text-[#F3F1E8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-black">
              01 / SHOWREEL
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F3F1E8] mt-2">
              MOTION & CINEMA
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#A3A199] leading-relaxed">
            A curated reel demonstrating our directing, editorial pacing, cinematography, sound design, and creative tech capabilities.
          </p>
        </div>

        <VideoShowcase
          videoUrl={getR2VideoUrl("/videos/showreel/smp_showreel.mp4")}
          posterUrl="/images/showreel-poster.png"
          title="SMP 2026 Creative Showreel"
        />

        <ShowreelMeta />
      </div>
    </section>
  );
}
