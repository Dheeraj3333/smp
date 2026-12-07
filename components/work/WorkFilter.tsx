"use client";

import { cn } from "@/lib/utils";

interface WorkFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export function WorkFilter({
  categories,
  activeCategory,
  onSelectCategory,
}: WorkFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:gap-3 py-4">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border select-none",
              isActive
                ? "bg-[#0A0A0A] text-[#F3F1E8] border-[#0A0A0A]"
                : "bg-transparent text-[#77756D] border-[#0A0A0A]/15 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
            )}
            data-cursor="button"
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
