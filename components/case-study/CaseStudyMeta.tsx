import { Badge } from "@/components/ui/badge";

interface CaseStudyMetaProps {
  client: string;
  year: string;
  category: string;
  services: string[];
}

export function CaseStudyMeta({
  client,
  year,
  category,
  services,
}: CaseStudyMetaProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-[#0A0A0A]/10 text-xs font-mono">
      <div>
        <span className="text-[#77756D] uppercase block mb-1">CLIENT</span>
        <span className="text-base font-display font-bold text-[#0A0A0A]">{client}</span>
      </div>

      <div>
        <span className="text-[#77756D] uppercase block mb-1">YEAR</span>
        <span className="text-base font-display font-bold text-[#0A0A0A]">{year}</span>
      </div>

      <div>
        <span className="text-[#77756D] uppercase block mb-1">DISCIPLINE</span>
        <span className="text-base font-display font-bold text-[#0A0A0A]">{category}</span>
      </div>

      <div>
        <span className="text-[#77756D] uppercase block mb-2">SERVICES</span>
        <div className="flex flex-wrap gap-1.5">
          {services.map((service) => (
            <Badge key={service} variant="secondary" className="text-[10px]">
              {service}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
