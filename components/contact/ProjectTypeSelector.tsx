"use client";

import { cn } from "@/lib/utils";

interface ProjectTypeSelectorProps {
  selectedTypes: string[];
  onToggleType: (type: string) => void;
}

const servicesList = [
  "Social Media",
  "Video Production",
  "Scriptwriting",
  "Website Development",
  "Software Development",
  "Campaign",
  "Other",
];

export function ProjectTypeSelector({
  selectedTypes,
  onToggleType,
}: ProjectTypeSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold">
        What disciplines do you need? *
      </label>
      <div className="flex flex-wrap gap-2">
        {servicesList.map((type) => {
          const isSelected = selectedTypes.includes(type);
          return (
            <button
              type="button"
              key={type}
              onClick={() => onToggleType(type)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border select-none",
                isSelected
                  ? "bg-[#0A0A0A] text-[#C8FF3D] border-[#0A0A0A] font-bold shadow-sm"
                  : "bg-[#EAE7DC]/60 text-[#77756D] border-[#0A0A0A]/10 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              )}
              data-cursor="button"
            >
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}
