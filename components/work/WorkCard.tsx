"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/data/projects";
import { WorkHoverOverlay } from "./WorkHoverOverlay";
import { WorkMeta } from "./WorkMeta";
import { cn } from "@/lib/utils";

interface WorkCardProps {
  project: Project;
  showMetaBelow?: boolean;
  priority?: boolean;
  className?: string;
}

export function WorkCard({
  project,
  showMetaBelow = true,
  priority = false,
  className,
}: WorkCardProps) {
  const getAspectRatioClass = (aspectRatio: Project["aspectRatio"]) => {
    switch (aspectRatio) {
      case "tall":
        return "aspect-[3/4] md:aspect-[2/3]";
      case "square":
        return "aspect-square";
      case "landscape":
        return "aspect-[16/10] md:aspect-[16/9]";
      case "portrait":
      default:
        return "aspect-[4/5]";
    }
  };

  return (
    <div className={cn("group flex flex-col w-full", className)}>
      <Link
        href={`/work/${project.slug}`}
        className="relative block w-full rounded-2xl overflow-hidden border border-[#0A0A0A]/10 bg-[#EAE7DC] shadow-sm cursor-pointer"
        data-cursor="view"
      >
        <div className={cn("relative w-full overflow-hidden", getAspectRatioClass(project.aspectRatio))}>
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <WorkHoverOverlay
            title={project.title}
            category={project.category}
            year={project.year}
          />
        </div>
      </Link>

      {showMetaBelow && (
        <WorkMeta
          client={project.client}
          category={project.category}
          year={project.year}
          services={project.services}
        />
      )}
    </div>
  );
}
