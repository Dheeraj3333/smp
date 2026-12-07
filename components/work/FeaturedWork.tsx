import Link from "next/link";
import { getFeaturedProjects } from "@/lib/data/projects";
import { WorkCard } from "./WorkCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FeaturedWork() {
  const featured = getFeaturedProjects().slice(0, 4);

  return (
    <section id="selected-work" className="w-full py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0A0A0A]/10 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
              02 / SELECTED WORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A] mt-2">
              FEATURED PROJECTS
            </h2>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-[#0A0A0A]/20 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1E8]"
          >
            <Link href="/work" className="flex items-center gap-2">
              <span>View all work</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {/* 2-Column Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {featured.map((project, index) => (
            <div
              key={project.id}
              className={index % 2 === 1 ? "md:translate-y-12" : ""}
            >
              <WorkCard project={project} priority={index < 2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
