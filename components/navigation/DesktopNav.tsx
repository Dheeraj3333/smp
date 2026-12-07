"use client";

import Link from "next/link";
import { mainNavLinks } from "@/lib/data/navigation";
import { NavLink } from "./NavLink";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function DesktopNav() {
  return (
    <div className="hidden md:flex items-center gap-8">
      <nav className="flex items-center gap-8">
        {mainNavLinks.map((link) => (
          <NavLink key={link.href} href={link.href} label={link.label} />
        ))}
      </nav>

      <Button
        asChild
        size="sm"
        className="bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#1C1C1C] hover:text-[#C8FF3D] transition-all"
      >
        <Link href="/contact" className="flex items-center gap-1.5 font-medium">
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </Button>
    </div>
  );
}
