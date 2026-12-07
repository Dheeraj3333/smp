import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/lib/data/projects";
import {
  CaseStudyHero,
  CaseStudyMeta,
  CaseStudySection,
  CaseStudyExecution,
  CaseStudyResults,
  CaseStudyGallery,
  CaseStudyNext,
} from "@/components/case-study";
import { FinalCTA } from "@/components/cta";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — SMP Production",
    };
  }

  return {
    title: `${project.title} — ${project.client} | SMP Production`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.client} | SMP Production`,
      description: project.description,
      images: [
        {
          url: project.thumbnail,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex flex-col w-full pt-32 md:pt-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full flex flex-col gap-12 mb-16 md:mb-24">
        <CaseStudyHero
          title={project.title}
          tagline={project.tagline}
          heroImage={project.thumbnail}
          category={project.category}
        />

        <CaseStudyMeta
          client={project.client}
          year={project.year}
          category={project.category}
          services={project.services}
        />

        <CaseStudySection
          challenge={project.challenge}
          approach={project.approach}
        />

        <CaseStudyExecution execution={project.execution} />

        <CaseStudyResults results={project.results} />

        <CaseStudyGallery gallery={project.gallery} />

        <CaseStudyNext nextSlug={project.nextProjectSlug} />
      </div>

      <FinalCTA />
    </main>
  );
}
