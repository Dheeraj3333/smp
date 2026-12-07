"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { storyHighlights, StoryHighlight } from "@/lib/data/reels";

interface InstagramHighlightsProps {
  onHighlightClick: (highlight: StoryHighlight) => void;
  activeCategory?: string;
}

export function InstagramHighlights({
  onHighlightClick,
  activeCategory,
}: InstagramHighlightsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -240 : 240;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto w-full py-3 sm:py-5 -mx-4 px-4 sm:mx-auto sm:px-0">
      {/* Horizontal Scroll Controls for Desktop */}
      <button
        onClick={() => scroll("left")}
        aria-label="Scroll highlights left"
        className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#F3F1E8] border border-[#0A0A0A]/15 shadow-md items-center justify-center text-[#0A0A0A] hover:bg-[#EAE7DC] transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => scroll("right")}
        aria-label="Scroll highlights right"
        className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#F3F1E8] border border-[#0A0A0A]/15 shadow-md items-center justify-center text-[#0A0A0A] hover:bg-[#EAE7DC] transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Highlights Tray */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-3.5 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {storyHighlights.map((highlight) => {
          const isCategoryActive = activeCategory === highlight.category;

          return (
            <button
              key={highlight.id}
              onClick={() => onHighlightClick(highlight)}
              className="group flex flex-col items-center gap-1.5 shrink-0 focus:outline-none"
              data-cursor="button"
              title={`View ${highlight.name} video highlights (${highlight.videos?.length || 0} story reels)`}
            >
              {/* Highlight Circle Ring */}
              <div
                className={`relative p-[2px] sm:p-[2.5px] rounded-full transition-all duration-300 group-hover:scale-105 ${
                  isCategoryActive
                    ? "bg-[#C8FF3D] ring-2 ring-[#0A0A0A] ring-offset-2 ring-offset-[#F3F1E8]"
                    : "bg-[#0A0A0A]/20 group-hover:bg-[#0A0A0A]/40"
                }`}
              >
                <div className="relative w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full overflow-hidden bg-[#EAE7DC] border-[2px] border-[#F3F1E8] shadow-sm">
                  <Image
                    src={highlight.coverImage}
                    alt={highlight.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 text-white/90 fill-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>

              {/* Title label */}
              <span
                className={`text-[11px] sm:text-xs font-normal tracking-tight truncate max-w-[62px] sm:max-w-[76px] transition-colors text-center ${
                  isCategoryActive
                    ? "text-[#0A0A0A] font-bold"
                    : "text-[#0A0A0A]/90 group-hover:text-[#0A0A0A]"
                }`}
              >
                {highlight.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
