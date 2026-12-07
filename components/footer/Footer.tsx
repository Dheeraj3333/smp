import { FooterBrand } from "./FooterBrand";
import { FooterLinks } from "./FooterLinks";
import { SocialLinks } from "./SocialLinks";
import { contactInfo } from "@/lib/data/navigation";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="w-full bg-[#EAE7DC]/60 border-t border-[#0A0A0A]/10 mt-auto pt-16 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          <div className="md:col-span-6">
            <FooterBrand />
          </div>
          <div className="md:col-span-3">
            <FooterLinks />
          </div>
          <div className="md:col-span-3">
            <SocialLinks />
          </div>
        </div>

        <Separator className="bg-[#0A0A0A]/10 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#77756D]">
          <span>{contactInfo.tagline}</span>
          <span>{contactInfo.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
