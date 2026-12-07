import type { Metadata } from "next";
import {
  AboutManifesto,
  StudioValuesGrid,
  TeamSection,
} from "@/components/about";
import { FinalCTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "About Studio — SMP Production",
  description:
    "We are SMP Production. A creative production and marketing studio bringing together strategy, storytelling, design and technology.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col w-full pt-32 md:pt-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full mb-16 md:mb-24 flex flex-col gap-12">
        <AboutManifesto />
        <StudioValuesGrid />
        <TeamSection />
      </div>

      <FinalCTA />
    </main>
  );
}
