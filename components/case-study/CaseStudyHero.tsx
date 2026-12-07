import Image from "next/image";

interface CaseStudyHeroProps {
  title: string;
  tagline: string;
  heroImage: string;
  category: string;
}

export function CaseStudyHero({
  title,
  tagline,
  heroImage,
  category,
}: CaseStudyHeroProps) {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <div className="flex flex-col gap-4 max-w-4xl">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          {category} / CASE STUDY
        </span>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#0A0A0A] leading-[0.95]">
          {title}
        </h1>
        <p className="text-lg sm:text-2xl text-[#77756D] font-normal leading-relaxed pt-2">
          {tagline}
        </p>
      </div>

      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A] aspect-[16/9] md:aspect-[21/9] shadow-lg">
        <Image
          src={heroImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
