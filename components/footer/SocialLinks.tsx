import { socialLinks } from "@/lib/data/navigation";
import { ArrowUpRight } from "lucide-react";

export function SocialLinks() {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#77756D]">
        Connect
      </span>
      <ul className="flex flex-col gap-2">
        {socialLinks.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#0A0A0A] hover:text-[#77756D] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="size-3 text-[#77756D]" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
