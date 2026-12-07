"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/data/projects";
import { WorkCard } from "./WorkCard";
import { WorkFilter } from "./WorkFilter";

interface WorkMasonryProps {
  projects: Project[];
}

export function WorkMasonry({ projects }: WorkMasonryProps) {
  const categories = ["All", "Film & Video", "Social & Content", "Digital & Web", "Strategy"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <WorkFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <motion.div
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 [column-fill:_balance]"
      >
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="break-inside-avoid mb-6 md:mb-8"
            >
              <WorkCard project={project} priority={index < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
