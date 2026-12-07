"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { InstagramHeader } from "./InstagramHeader";
import { InstagramHighlights } from "./InstagramHighlights";
import { InstagramTabs, FeedTab } from "./InstagramTabs";
import { InstagramReelCard } from "./InstagramReelCard";
import { InstagramTaggedCard } from "./InstagramTaggedCard";
import { ReelModal } from "./ReelModal";
import { StoryModal } from "./StoryModal";
import {
  contentProjects,
  techProjects,
  storyHighlights,
  taggedPostsData,
  Reel,
  StoryHighlight,
} from "@/lib/data/reels";

export function InstagramWorkFeed() {
  const [activeTab, setActiveTab] = useState<FeedTab>("content");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeReel, setActiveReel] = useState<Reel | null>(null);
  const [activeHighlight, setActiveHighlight] = useState<StoryHighlight | null>(null);

  // Filter content projects based on category
  const filteredContent = contentProjects.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Filter tech / websites & softwares projects based on category
  const filteredTech = techProjects.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Active list based on current tab
  const currentList = activeTab === "websites_softwares" ? filteredTech : filteredContent;

  const handleStoryFromHeader = (slug: string) => {
    const highlight = storyHighlights.find((h) => h.slug === slug) || storyHighlights[0];
    setActiveHighlight(highlight);
  };

  const handleHighlightClick = (highlight: StoryHighlight) => {
    setActiveHighlight(highlight);
  };

  return (
    <section className="w-full max-w-[1100px] mx-auto flex flex-col">
      {/* 1. Instagram Profile Header */}
      <InstagramHeader
        onStoryClick={handleStoryFromHeader}
        postsCount={contentProjects.length + techProjects.length}
      />

      {/* 2. Story Highlights Carousel */}
      <InstagramHighlights
        onHighlightClick={handleHighlightClick}
        activeCategory={selectedCategory !== "All" ? selectedCategory : undefined}
      />

      {/* 3. Feed Mode Switcher & Category Filter Chips */}
      <InstagramTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* 4. Tab Content */}
      <div className="w-full min-h-[500px]">
        {/* 1. CONTENT TAB (Reels & Creative Video 3-Col Grid) */}
        {activeTab === "content" && (
          <div className="grid grid-cols-3 gap-[1.5px] sm:gap-4 md:gap-6 -mx-4 sm:mx-0">
            {filteredContent.map((reel, index) => (
              <InstagramReelCard
                key={reel.id}
                reel={reel}
                onClick={setActiveReel}
                index={index}
              />
            ))}
          </div>
        )}

        {/* 2. WEBSITES & SOFTWARES TAB (Software & Web Projects in 3-Col Video Reel format) */}
        {activeTab === "websites_softwares" && (
          <div className="grid grid-cols-3 gap-[1.5px] sm:gap-4 md:gap-6 -mx-4 sm:mx-0">
            {filteredTech.map((reel, index) => (
              <InstagramReelCard
                key={reel.id}
                reel={reel}
                onClick={setActiveReel}
                index={index}
              />
            ))}
          </div>
        )}

        {/* 3. CLIENT REVIEWS TAB */}
        {activeTab === "tagged" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
            {taggedPostsData.map((post, index) => (
              <InstagramTaggedCard
                key={post.id}
                post={post}
                index={index}
              />
            ))}
          </div>
        )}

        {activeTab !== "tagged" && currentList.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center gap-3 text-[#77756D]">
            <p className="text-base font-medium">No projects found in this category.</p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-bold text-[#0A0A0A] underline underline-offset-4"
            >
              View all projects
            </button>
          </div>
        )}
      </div>

      {/* 5. Modals */}
      <AnimatePresence>
        {activeReel && (
          <ReelModal
            reel={activeReel}
            reels={currentList}
            onClose={() => setActiveReel(null)}
            onNavigate={setActiveReel}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeHighlight && (
          <StoryModal
            highlight={activeHighlight}
            onClose={() => setActiveHighlight(null)}
            onNavigateHighlight={setActiveHighlight}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
