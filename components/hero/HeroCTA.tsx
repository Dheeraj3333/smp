"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export function HeroCTA() {
  const scrollToWork = () => {
    const workSection = document.getElementById("selected-work");
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      className="flex flex-wrap items-center gap-4 pt-4"
    >
      <Button
        asChild
        size="lg"
        className="bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#1C1C1C] hover:text-[#C8FF3D] transition-all"
      >
        <Link href="/contact" className="flex items-center gap-2 font-medium">
          <span>Start a project</span>
          <ArrowUpRight className="size-4" />
        </Link>
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={scrollToWork}
        className="border-[#0A0A0A]/20 hover:border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1E8]"
      >
        <span className="flex items-center gap-2 font-medium">
          <span>View our work</span>
          <ArrowDown className="size-4" />
        </span>
      </Button>
    </motion.div>
  );
}
