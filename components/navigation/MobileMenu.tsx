"use client";

import Link from "next/link";
import { footerNavLinks, socialLinks, contactInfo } from "@/lib/data/navigation";
import { NavLink } from "./NavLink";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface MobileMenuProps {
  onClose: () => void;
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  return (
    <div className="flex flex-col h-full justify-between pt-12 pb-6">
      <div className="flex flex-col gap-6">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#77756D]">
          Navigation
        </span>
        <nav className="flex flex-col gap-4">
          {footerNavLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              onClick={onClose}
              className="text-2xl font-display font-medium text-[#0A0A0A] hover:text-[#0A0A0A]"
            />
          ))}
        </nav>

        <div className="pt-4">
          <Button
            asChild
            size="lg"
            className="w-full bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#1C1C1C] hover:text-[#C8FF3D]"
            onClick={onClose}
          >
            <Link href="/contact" className="flex items-center justify-center gap-2">
              <span>Start a Project</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Separator />
        <div className="flex flex-col gap-2 text-xs text-[#77756D]">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A0A0A]">
            Direct Inquiries
          </span>
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-sm font-medium text-[#0A0A0A] hover:text-[#77756D] transition-colors"
          >
            {contactInfo.email}
          </a>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono uppercase tracking-wider text-[#77756D] hover:text-[#0A0A0A] transition-colors"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
