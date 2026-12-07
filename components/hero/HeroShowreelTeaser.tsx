"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function HeroShowreelTeaser() {
  const scrollToReel = () => {
    const reel = document.getElementById("showreel");
    if (reel) {
      reel.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
      className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A] aspect-[16/9] md:aspect-[21/9] shadow-lg group cursor-pointer"
      onClick={scrollToReel}
      data-cursor="view"
    >
      <Image
        src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1800&auto=format&fit=crop"
        alt="SMP Showreel 2026"
        fill
        priority
        className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/30" />

      {/* Center Play Indicator */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="size-16 md:size-20 rounded-full bg-[#F3F1E8]/90 text-[#0A0A0A] backdrop-blur-md flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#C8FF3D] transition-all duration-300">
          <Play className="size-6 md:size-8 fill-current translate-x-0.5" />
        </div>
      </div>

      {/* Top Meta */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2">
        <span className="inline-block size-2 rounded-full bg-[#C8FF3D] animate-pulse" />
        <span className="text-xs font-mono uppercase tracking-widest text-[#F3F1E8]/90">
          SMP / SHOWREEL
        </span>
      </div>

      {/* Bottom Meta */}
      <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex justify-between items-end text-xs font-mono text-[#F3F1E8]/80">
        <div>
          <span className="block text-[#C8FF3D] font-bold">2026 EDITION</span>
          <span>Cinematic, Motion & Interactive</span>
        </div>
        <span className="hidden sm:inline-block uppercase tracking-wider text-[11px] text-[#F3F1E8]/60">
          Click to play full reel ↓
        </span>
      </div>
    </motion.div>
  );
}
