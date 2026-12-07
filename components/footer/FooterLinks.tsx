import Link from "next/link";
import { footerNavLinks } from "@/lib/data/navigation";

export function FooterLinks() {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#77756D]">
        Index
      </span>
      <ul className="flex flex-col gap-2">
        {footerNavLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm font-medium text-[#0A0A0A] hover:text-[#77756D] transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
