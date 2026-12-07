import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { contactInfo } from "@/lib/data/navigation";

export function FinalCTA() {
  return (
    <section className="w-full py-20 md:py-32 bg-[#0A0A0A] text-[#F3F1E8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 p-8 sm:p-12 md:p-16 rounded-3xl bg-[#141414] border border-white/10">
          <div className="flex flex-col gap-6 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C8FF3D]">
              08 / INITIATE
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#F3F1E8] leading-[0.92]">
              HAVE SOMETHING <br />
              WORTH BUILDING?
            </h2>
            <p className="text-base sm:text-xl text-[#A3A199] leading-relaxed">
              Tell us about your brand, vision, and timeline. Let&apos;s build something impossible to ignore.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[#C8FF3D] text-[#0A0A0A] hover:bg-[#b8f526] font-bold"
            >
              <Link href="/contact" className="flex items-center justify-center gap-2">
                <span>Start a Project</span>
                <ArrowUpRight className="size-5" />
              </Link>
            </Button>

            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 text-sm font-mono text-[#F3F1E8] hover:border-white hover:text-[#C8FF3D] transition-colors"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
