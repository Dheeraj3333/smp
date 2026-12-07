"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface WorkHoverOverlayProps {
  title: string;
  category: string;
  year: string;
}

export function WorkHoverOverlay({
  title,
  category,
  year,
}: WorkHoverOverlayProps) {
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 md:p-8 text-[#F3F1E8]">
      <div className="flex justify-between items-start">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#C8FF3D]">
          {category}
        </span>
        <div className="size-10 rounded-full bg-[#F3F1E8] text-[#0A0A0A] flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <ArrowUpRight className="size-5" />
        </div>
      </div>

      <div>
        <span className="text-xs font-mono text-[#A3A199] block mb-1">{year}</span>
        <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#F3F1E8]">
          {title}
        </h3>
      </div>
    </div>
  );
}
