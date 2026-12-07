"use client";

import { motion } from "framer-motion";
import { Grid3X3, Clapperboard, UserCheck } from "lucide-react";

export type FeedTab = "content" | "websites_softwares" | "tagged";

interface InstagramTabsProps {
  activeTab: FeedTab;
  onTabChange: (tab: FeedTab) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const contentCategories = [
  "All",
  "Chefs",
  "Doctors",
  "Influencers",
  "Cinematics",
  "Events",
  "Interior",
  "PG_room",
  "Cafes",
];

const techCategories = [
  "All",
  "Websites",
  "Software",
];

const reviewCategories = [
  "All",
  "Chefs",
  "Doctors",
  "Interior",
  "Cafes",
  "Influencers",
  "Events",
];

export function InstagramTabs({
  activeTab,
  onTabChange,
  selectedCategory,
  onCategoryChange,
}: InstagramTabsProps) {
  const categories =
    activeTab === "websites_softwares"
      ? techCategories
      : activeTab === "tagged"
      ? reviewCategories
      : contentCategories;

  return (
    <div className="flex flex-col gap-3 sm:gap-6 pt-2 sm:pt-4 pb-4 sm:pb-8 border-t border-[#0A0A0A]/10">
      {/* Primary Instagram Tabs: 3 Equal Width Columns matching mobile Instagram */}
      <div className="grid grid-cols-3 w-full border-b border-[#0A0A0A]/10">
        {/* Tab 1: CONTENT */}
        <button
          onClick={() => {
            onTabChange("content");
            onCategoryChange("All");
          }}
          className={`relative flex items-center justify-center gap-1.5 sm:gap-2 py-3 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider transition-colors ${
            activeTab === "content"
              ? "text-[#0A0A0A]"
              : "text-[#77756D] hover:text-[#0A0A0A]"
          }`}
          data-cursor="button"
        >
          <Clapperboard className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          <span className="truncate">CONTENT</span>
          {activeTab === "content" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#0A0A0A]"
            />
          )}
        </button>

        {/* Tab 2: WEBSITES & SOFTWARES */}
        <button
          onClick={() => {
            onTabChange("websites_softwares");
            onCategoryChange("All");
          }}
          className={`relative flex items-center justify-center gap-1.5 sm:gap-2 py-3 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider transition-colors ${
            activeTab === "websites_softwares"
              ? "text-[#0A0A0A]"
              : "text-[#77756D] hover:text-[#0A0A0A]"
          }`}
          data-cursor="button"
        >
          <Grid3X3 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          <span className="truncate">WEBSITES & SOFTWARES</span>
          {activeTab === "websites_softwares" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#0A0A0A]"
            />
          )}
        </button>

        {/* Tab 3: CLIENT REVIEWS */}
        <button
          onClick={() => {
            onTabChange("tagged");
            onCategoryChange("All");
          }}
          className={`relative flex items-center justify-center gap-1.5 sm:gap-2 py-3 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider transition-colors ${
            activeTab === "tagged"
              ? "text-[#0A0A0A]"
              : "text-[#77756D] hover:text-[#0A0A0A]"
          }`}
          data-cursor="button"
        >
          <UserCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          <span className="truncate">CLIENT REVIEWS</span>
          {activeTab === "tagged" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#0A0A0A]"
            />
          )}
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-tight whitespace-nowrap transition-all duration-200 ${
                isSelected
                  ? "bg-[#0A0A0A] text-[#F3F1E8] shadow-sm font-semibold"
                  : "bg-[#EAE7DC]/80 text-[#0A0A0A]/80 hover:bg-[#EAE7DC] hover:text-[#0A0A0A] border border-[#0A0A0A]/5"
              }`}
              data-cursor="button"
            >
              {cat === "All" ? "✨ All Work" : `#${cat}`}
            </button>
          );
        })}
      </div>
    </div>
  );
}
