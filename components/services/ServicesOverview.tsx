import Link from "next/link";
import { services } from "@/lib/data/services";
import { ServiceCard } from "./ServiceCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ServicesOverview() {
  return (
    <section className="w-full py-20 md:py-32 bg-[#EAE7DC]/30 border-y border-[#0A0A0A]/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
              03 / WHAT WE MAKE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A] mt-2">
              DISCIPLINES & CAPABILITIES
            </h2>
            <p className="text-base sm:text-lg text-[#77756D] leading-relaxed mt-4">
              We operate across the entire creative lifecycle—from brand strategy and screenwriting to high-end cinema production and modern full-stack web engineering.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-[#0A0A0A]/20 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1E8]"
          >
            <Link href="/services" className="flex items-center gap-2">
              <span>Explore all services</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {/* 3-Column Grid for the 6 Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
