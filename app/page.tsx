import { Hero } from "@/components/hero";
import { ShowreelSection } from "@/components/showreel";
import { FeaturedWork } from "@/components/work";
import { ServicesOverview } from "@/components/services";
import { MethodSection } from "@/components/method";
import { WhySMPSection } from "@/components/why-smp";
import { AboutStudio } from "@/components/about";
import { TestimonialsSection } from "@/components/testimonials";
import { FinalCTA } from "@/components/cta";

export default function HomePage() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <ShowreelSection />
      <FeaturedWork />
      <ServicesOverview />
      <MethodSection />
      <WhySMPSection />
      <AboutStudio />
      <TestimonialsSection />
      <FinalCTA />
    </main>
  );
}
