"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Eye, Heart, MessageCircle, Volume2, Pin } from "lucide-react";
import { Reel } from "@/lib/data/reels";

interface InstagramReelCardProps {
  reel: Reel;
  onClick: (reel: Reel) => void;
  index: number;
}

export function InstagramReelCard({ reel, onClick, index }: InstagramReelCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  {reel.thumbnail && console.log(reel.thumbnail) }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      onClick={() => onClick(reel)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-[9/16] rounded-none sm:rounded-2xl overflow-hidden bg-[#0A0A0A] border-0 sm:border border-[#0A0A0A]/10 shadow-none sm:shadow-sm cursor-pointer select-none"
      data-cursor="view"
    >
      {/* Background Image / Reel Frame */}
      {reel.thumbnail && 
        <Image
          src={reel.thumbnail}
          alt={reel.title}
          fill
          sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />}

      {/* Dark Ambient Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 group-hover:from-black/90 group-hover:via-black/30 transition-colors" />

      {/* Pinned Badge */}
      {reel.pinned && (
        <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 z-10 flex items-center gap-1 bg-[#0A0A0A]/85 backdrop-blur-md text-[#C8FF3D] px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider border border-[#C8FF3D]/30 shadow-md">
          <Pin className="w-2 sm:w-2.5 h-2 sm:h-2.5 fill-current" />
          <span className="hidden sm:inline">Featured</span>
        </div>
      )}

      {/* Audio Track Pill on Desktop */}
      <div className="hidden sm:block absolute top-3 left-3 z-10 max-w-[70%]">
        <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-[#F3F1E8] px-2.5 py-1 rounded-full text-[10px] font-medium truncate border border-white/10">
          <Volume2 className="w-3 h-3 text-[#C8FF3D] shrink-0" />
          <span className="truncate">{reel.audioTrack}</span>
        </div>
      </div>

      {/* Center Play Button Overlay on Desktop Hover */}
      <div
        className={`hidden sm:flex absolute inset-0 items-center justify-center transition-opacity duration-300 pointer-events-none ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
      >
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#C8FF3D] text-[#0A0A0A] flex items-center justify-center shadow-2xl pl-0.5">
          <Play className="w-5 h-5 md:w-6 md:h-6 fill-current" />
        </div>
      </div>

      {/* Bottom Content & Stats */}
      <div className="absolute bottom-0 left-0 right-0 p-1.5 sm:p-4 z-10 flex flex-col gap-1 sm:gap-2">
        {/* Caption snippet on Desktop */}
        <p className="hidden sm:block text-xs text-white/90 line-clamp-2 leading-snug font-normal drop-shadow-sm">
          {reel.caption}
        </p>

        {/* Client Tag & Views */}
        <div className="flex items-center justify-between sm:pt-1 sm:border-t sm:border-white/15 text-white/90 text-[10px] sm:text-xs">
          <div className="flex items-center gap-1 font-semibold text-white">
            <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-white text-white shrink-0" />
            <span>{reel.views}</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3 text-red-400 fill-red-400" />
              {(reel.likes / 1000).toFixed(1)}k
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3 text-white/70" />
              {reel.commentsCount}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
