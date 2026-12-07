import type { Service } from "@/lib/data/services";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface ServiceDetailProps {
  service: Service;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <div
      id={service.id}
      className="flex flex-col gap-8 py-12 md:py-16 border-t border-[#0A0A0A]/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left column: Number and Title */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-mono text-3xl md:text-4xl font-bold text-[#0A0A0A]">
            {service.number}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            {service.title}
          </h2>
          <p className="text-base sm:text-lg text-[#77756D] leading-relaxed pt-2">
            {service.fullDescription}
          </p>

          <div className="pt-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A0A0A] block mb-3 font-semibold">
              CORE CAPABILITIES
            </span>
            <div className="flex flex-wrap gap-2">
              {service.capabilities.map((cap) => (
                <Badge key={cap} variant="secondary">
                  {cap}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Image, Deliverables, Process */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A] aspect-[16/9]">
            <Image
              src={service.heroImage}
              alt={service.title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-6 md:p-8 rounded-2xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#0A0A0A] block mb-4 font-semibold">
                WHAT WE DELIVER
              </span>
              <ul className="flex flex-col gap-2.5">
                {service.deliverables.map((deliv) => (
                  <li
                    key={deliv}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#77756D] leading-relaxed"
                  >
                    <span className="size-1 rounded-full bg-[#0A0A0A] mt-2 shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#0A0A0A] block mb-4 font-semibold">
                TOOLING & ARSENAL
              </span>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {service.tools.map((tool) => (
                  <Badge
                    key={tool}
                    variant="outline"
                    className="bg-white/60 text-[11px]"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-[#0A0A0A] block mb-3 font-semibold">
                SPRINT PROCESS
              </span>
              <div className="flex flex-col gap-2 text-xs text-[#77756D]">
                {service.process.map((p) => (
                  <div key={p.step} className="flex gap-2">
                    <span className="font-mono font-bold text-[#0A0A0A] shrink-0">
                      {p.step}:
                    </span>
                    <span>{p.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
