import type { Metadata } from "next";
import { InstagramWorkFeed } from "@/components/work";
import { FinalCTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "Work & Reels — SMP Production (@sm_production.in)",
  description:
    "Explore our viral reels, medical clinic transformations, luxury interior tours, cafe showcases, and full-stack digital builds by SMP Production.",
};

export default function WorkPage() {
  return (
    <main className="flex flex-col w-full pt-20 sm:pt-32 md:pt-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 w-full mb-16 md:mb-24">
        {/* Instagram Profile Feed Interface */}
        <InstagramWorkFeed />
      </div>

      <FinalCTA />
    </main>
  );
}

