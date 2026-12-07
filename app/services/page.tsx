import type { Metadata } from "next";
import { services } from "@/lib/data/services";
import { ServiceDetail } from "@/components/services";
import { FinalCTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "Services & Capabilities — SMP Production",
  description:
    "Explore our full-spectrum capabilities across social media management, scriptwriting, video production, post production, website engineering, and software development.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-col w-full pt-32 md:pt-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full mb-16 md:mb-24">
        <div className="flex flex-col gap-4 max-w-4xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
            03 / DISCIPLINES
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#0A0A0A] leading-[0.95]">
            STRATEGY. CONTENT. <br />
            FILM. TECHNOLOGY.
          </h1>
          <p className="text-lg sm:text-xl text-[#77756D] font-normal leading-relaxed pt-2">
            We operate without departmental silos. Each discipline is engineered to amplify the others, producing cohesive brand systems that thrive across screens and formats.
          </p>
        </div>

        <div className="flex flex-col">
          {services.map((service) => (
            <ServiceDetail key={service.id} service={service} />
          ))}
        </div>
      </div>

      <FinalCTA />
    </main>
  );
}
