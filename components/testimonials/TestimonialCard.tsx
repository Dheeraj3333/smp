import type { Testimonial } from "@/lib/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="flex flex-col justify-between p-8 md:p-10 rounded-2xl md:rounded-3xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10 min-h-[340px]">
      <div className="flex flex-col gap-6">
        {testimonial.metric && (
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl md:text-4xl font-bold text-[#0A0A0A]">
              {testimonial.metric}
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#77756D]">
              {testimonial.metricLabel}
            </span>
          </div>
        )}

        <p className="text-base sm:text-lg text-[#0A0A0A] leading-relaxed font-normal">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="pt-6 border-t border-[#0A0A0A]/10 flex flex-col">
        <span className="font-display text-base font-bold text-[#0A0A0A]">
          {testimonial.author}
        </span>
        <span className="text-xs font-mono text-[#77756D]">
          {testimonial.role}, {testimonial.company}
        </span>
      </div>
    </div>
  );
}
