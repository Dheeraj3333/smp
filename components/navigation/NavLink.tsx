"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  label: string;
  isExternal?: boolean;
  className?: string;
  onClick?: () => void;
}

export function NavLink({
  href,
  label,
  isExternal,
  className,
  onClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={cn(
          "text-sm font-medium text-[#77756D] hover:text-[#0A0A0A] transition-colors duration-200",
          className
        )}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative text-sm font-medium transition-colors duration-200 py-1",
        isActive
          ? "text-[#0A0A0A] font-semibold"
          : "text-[#77756D] hover:text-[#0A0A0A]",
        className
      )}
    >
      <span>{label}</span>
      {isActive && (
        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8FF3D] rounded-full" />
      )}
    </Link>
  );
}
