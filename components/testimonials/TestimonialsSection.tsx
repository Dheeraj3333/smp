import { testimonials } from "@/lib/data/testimonials";
import { TestimonialCard } from "./TestimonialCard";

export function TestimonialsSection() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
            07 / TESTIMONIALS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            TRUSTED BY VISIONARIES
          </h2>
          <p className="text-base sm:text-lg text-[#77756D] leading-relaxed pt-2">
            What founders, creative directors, and CMOs say about working with SMP.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
