"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePageLoader } from "@/hooks/usePageLoader";
import { LoaderLogo } from "./LoaderLogo";
import { LoaderProgress } from "./LoaderProgress";

export function PageLoader() {
  const { isLoading, progress } = usePageLoader();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="smp-page-loader"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#F3F1E8] text-[#0A0A0A] select-none"
        >
          <div className="flex flex-col items-center">
            <LoaderLogo />
            <LoaderProgress progress={progress} />
          </div>
          <div className="absolute bottom-8 text-[11px] font-mono tracking-widest text-[#77756D] uppercase">
            Strategy × Content × Film × Technology
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
