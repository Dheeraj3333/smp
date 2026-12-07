import Link from "next/link";
import { getProjectBySlug } from "@/lib/data/projects";
import { ArrowRight } from "lucide-react";

interface CaseStudyNextProps {
  nextSlug?: string;
}

export function CaseStudyNext({ nextSlug }: CaseStudyNextProps) {
  if (!nextSlug) return null;
  const nextProject = getProjectBySlug(nextSlug);
  if (!nextProject) return null;

  return (
    <div className="pt-16 border-t border-[#0A0A0A]/10">
      <Link
        href={`/work/${nextProject.slug}`}
        className="group block p-8 md:p-12 rounded-3xl bg-[#EAE7DC]/60 hover:bg-[#EAE7DC] border border-[#0A0A0A]/10 transition-all duration-300"
        data-cursor="view"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
              NEXT PROJECT → {nextProject.category}
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A] group-hover:translate-x-2 transition-transform duration-300">
              {nextProject.title}
            </h3>
            <span className="text-sm font-mono text-[#77756D]">
              {nextProject.client} ({nextProject.year})
            </span>
          </div>

          <div className="size-14 rounded-full bg-[#0A0A0A] text-[#F3F1E8] group-hover:bg-[#C8FF3D] group-hover:text-[#0A0A0A] flex items-center justify-center transition-all duration-300 shrink-0">
            <ArrowRight className="size-6 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </div>
  );
}
