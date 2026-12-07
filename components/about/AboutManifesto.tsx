import Image from "next/image";

export function AboutManifesto() {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      <div className="flex flex-col gap-4 max-w-4xl">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          THE MANIFESTO
        </span>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#0A0A0A] leading-[0.95]">
          ENGINEERED FOR BRANDS READY TO MOVE FORWARD.
        </h1>
        <p className="text-lg sm:text-2xl text-[#77756D] font-normal leading-relaxed pt-2">
          SMP Production is a creative marketing studio bridging the divide between cinematic storytelling and modern software engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A]">
          <Image
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
            alt="On Location Film Set"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A]">
          <Image
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop"
            alt="Engineering & Creative Technology"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
