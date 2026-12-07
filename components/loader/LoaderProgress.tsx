"use client";

import { motion } from "framer-motion";

interface LoaderProgressProps {
  progress: number;
}

export function LoaderProgress({ progress }: LoaderProgressProps) {
  return (
    <div className="w-48 md:w-56 mt-8 flex flex-col items-center gap-2">
      <div className="w-full h-[2px] bg-[#0A0A0A]/10 overflow-hidden relative rounded-full">
        <motion.div
          className="h-full bg-[#0A0A0A]"
          style={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.1 }}
        />
      </div>
      <div className="flex justify-between items-center w-full text-[10px] uppercase font-mono text-[#77756D] tracking-widest">
        <span>INITIALIZING</span>
        <span className="font-semibold text-[#0A0A0A]">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
