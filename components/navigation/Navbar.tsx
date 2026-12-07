"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-[#F3F1E8]/90 backdrop-blur-md border-b border-[#0A0A0A]/10 py-3.5 shadow-sm"
          : "bg-transparent py-5 md:py-6"
      )}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="relative flex items-center group focus:outline-none"
          aria-label="SMP Production Homepage"
        >
          <div className="relative w-28 h-8 md:w-36 md:h-10 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/smp_website_logo.png"
              alt="SMP Production"
              fill
              priority
              className="object-contain scale-150 "
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <DesktopNav />

        {/* Mobile Navigation */}
        <MobileNav />
      </div>
    </header>
  );
}
