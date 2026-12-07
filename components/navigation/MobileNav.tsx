"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            aria-label="Toggle navigation menu"
            className="p-2 rounded-full border border-[#0A0A0A]/15 text-[#0A0A0A] hover:bg-[#0A0A0A]/5 transition-colors"
          >
            <Menu className="size-5" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full sm:max-w-md bg-[#F3F1E8]">
          <SheetTitle className="sr-only">SMP Mobile Navigation</SheetTitle>
          <MobileMenu onClose={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}
