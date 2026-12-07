"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function LoaderLogo() {
  return (
    <div className="flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-28 h-28 md:w-36 md:h-36"
      >
        <Image
          src="/images/smp_brand_logo.png"
          alt="SMP Production"
          fill
          priority
          className="object-contain"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="mt-3 flex items-center gap-2"
      >
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#77756D] font-mono">
          Creative Studio
        </span>
      </motion.div>
    </div>
  );
}
