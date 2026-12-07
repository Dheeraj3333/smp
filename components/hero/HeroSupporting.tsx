"use client";

import { motion } from "framer-motion";

export function HeroSupporting() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="flex flex-col gap-6 max-w-xl"
    >
      <p className="text-lg sm:text-xl text-[#77756D] font-normal leading-relaxed">
        Strategy, content, film and technology for brands ready to move forward. We engineer campaigns, cinematic stories, and digital flagships that command cultural attention.
      </p>

      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#0A0A0A]/10 text-xs font-mono text-[#77756D]">
        <div>
          <span className="text-[#0A0A0A] font-semibold block">FOCUS</span>
          <span>Full-Spectrum Creative & Tech</span>
        </div>
        <div>
          <span className="text-[#0A0A0A] font-semibold block">BASED IN</span>
          <span>Mumbai & Bangalore (Global)</span>
        </div>
      </div>
    </motion.div>
  );
}
