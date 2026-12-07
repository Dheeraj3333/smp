import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AboutStudio() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A]">
              <Image
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop"
                alt="SMP Studio Production Suite"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-xs font-mono text-[#F3F1E8]">
                <span className="text-[#C8FF3D] block font-bold">STUDIO ARCHIVE</span>
                <span>Production & Editorial Suite</span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
              06 / ABOUT THE STUDIO
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#0A0A0A] leading-[0.95]">
              WE&apos;RE SMP.
            </h2>
            <p className="text-lg sm:text-xl text-[#0A0A0A] font-medium leading-relaxed">
              A creative production and marketing studio bringing together strategy, storytelling, design and technology.
            </p>
            <p className="text-sm sm:text-base text-[#77756D] leading-relaxed">
              We were founded on the conviction that high-performing brands demand seamless continuity between vision and execution. We reject the fragmented agency model in favor of a nimble, high-craft studio that delivers with cinematic fidelity and software rigor.
            </p>

            <div className="pt-4">
              <Button
                asChild
                variant="outline"
                className="border-[#0A0A0A]/20 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1E8]"
              >
                <Link href="/about" className="flex items-center gap-2">
                  <span>Learn more about us</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
