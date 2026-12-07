"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Play, Layers } from "lucide-react";
import { Reel } from "@/lib/data/reels";

interface InstagramGridCardProps {
  reel: Reel;
  onClick: (reel: Reel) => void;
  index: number;
}

export function InstagramGridCard({ reel, onClick, index }: InstagramGridCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onClick={() => onClick(reel)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-square rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]/10 shadow-sm cursor-pointer select-none"
      data-cursor="view"
    >
      <Image
        src={reel.thumbnail}
        alt={reel.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Media Type Indicator (Top Right) */}
      <div className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white">
        <Play className="w-3.5 h-3.5 fill-current" />
      </div>

      {/* Hover Stats Overlay */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 text-white transition-opacity duration-200 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="font-display font-bold text-center px-4 text-sm line-clamp-1">
          {reel.title}
        </span>
        <div className="flex items-center gap-6 font-semibold text-sm">
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-[#C8FF3D] fill-current" />
            <span>{(reel.likes / 1000).toFixed(1)}k</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4 text-white fill-current" />
            <span>{reel.commentsCount}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
