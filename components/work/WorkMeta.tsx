interface WorkMetaProps {
  client: string;
  category: string;
  year: string;
  services?: string[];
}

export function WorkMeta({ client, category, year, services }: WorkMetaProps) {
  return (
    <div className="flex flex-col gap-2 pt-4">
      <div className="flex items-center justify-between text-xs font-mono text-[#77756D]">
        <span className="font-semibold text-[#0A0A0A] uppercase tracking-wider">{client}</span>
        <span>{year}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#77756D]">
          {category}
        </span>
        {services && services.length > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#77756D]/70">
            <span>•</span>
            <span>{services.slice(0, 2).join(", ")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
