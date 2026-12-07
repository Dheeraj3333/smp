import { contactInfo, socialLinks } from "@/lib/data/navigation";
import { ArrowUpRight, Clock, MapPin, Mail } from "lucide-react";

export function ContactInfo() {
  return (
    <div className="flex flex-col justify-between p-8 md:p-12 rounded-3xl bg-[#0A0A0A] text-[#F3F1E8] h-full">
      <div className="flex flex-col gap-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#C8FF3D]">
            STUDIO DISPATCH
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F3F1E8] mt-2">
            LET&apos;S BUILD SOMETHING ICONIC
          </h2>
          <p className="text-sm sm:text-base text-[#A3A199] leading-relaxed mt-3">
            We partner with visionary founders, CMOs, and global brands ready to command their category.
          </p>
        </div>

        <div className="flex flex-col gap-6 pt-4 border-t border-white/10 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="size-5 text-[#C8FF3D] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-mono text-[#A3A199] block uppercase">Direct Inquiries</span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="font-medium text-[#F3F1E8] hover:text-[#C8FF3D] transition-colors"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="size-5 text-[#C8FF3D] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-mono text-[#A3A199] block uppercase">Response Time</span>
              <span className="font-medium text-[#F3F1E8]">Within 24 Business Hours</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-[#C8FF3D] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-mono text-[#A3A199] block uppercase">Studios</span>
              <span className="font-medium text-[#F3F1E8]">{contactInfo.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 mt-8 border-t border-white/10 flex flex-col gap-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[#A3A199]">
          Follow The Work
        </span>
        <div className="flex flex-wrap gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#F3F1E8] hover:text-[#C8FF3D] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="size-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
