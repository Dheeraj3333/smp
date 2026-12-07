import type { Service } from "@/lib/data/services";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group flex flex-col justify-between p-8 md:p-10 rounded-2xl md:rounded-3xl bg-[#EAE7DC]/60 hover:bg-[#EAE7DC] border border-[#0A0A0A]/10 transition-all duration-300">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <span className="font-mono text-2xl md:text-3xl font-bold text-[#0A0A0A] group-hover:text-[#0A0A0A]">
            {service.number}
          </span>
          <span className="size-2 rounded-full bg-[#0A0A0A] opacity-20 group-hover:opacity-100 group-hover:bg-[#C8FF3D] transition-all" />
        </div>

        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#0A0A0A] mb-3">
            {service.title}
          </h3>
          <p className="text-sm md:text-base text-[#77756D] leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="pt-8 mt-6 border-t border-[#0A0A0A]/10">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#77756D] block mb-3">
          KEY DELIVERABLES
        </span>
        <div className="flex flex-wrap gap-1.5">
          {service.deliverables.slice(0, 3).map((item) => (
            <Badge
              key={item}
              variant="outline"
              className="text-[10px] border-[#0A0A0A]/15 bg-white/40"
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
