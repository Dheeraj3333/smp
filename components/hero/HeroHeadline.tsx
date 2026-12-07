"use client";

import { motion } from "framer-motion";

export function HeroHeadline() {
  return (
    <div className="flex flex-col">
      <div className="overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex items-center gap-3 pb-3"
        >
          <span className="inline-block size-2 rounded-full bg-black" />
          <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
            Strategy × Content × Film × Technology
          </span>
        </motion.div>
      </div>

      <div className="overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: "40%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.75rem] font-bold tracking-tight text-[#0A0A0A] leading-[0.92] uppercase"
        >
          WE MAKE <br className="hidden sm:inline" />
          BRANDS <br className="hidden sm:inline" />
          IMPOSSIBLE <br className="hidden sm:inline" />
          TO IGNORE.
        </motion.h1>
      </div>
    </div>
  );
}
