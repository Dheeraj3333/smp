import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/data/navigation";

export function FooterBrand() {
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <Link href="/" className="relative w-36 h-10 inline-block">
        <Image
          src="/images/smp_website_logo.png"
          alt="SMP Production"
          fill
          className="object-contain scale-180"
        />
      </Link>
      <p className="text-sm text-[#77756D] leading-relaxed">
        A multidisciplinary creative agency combining strategy, content, film and technology to build brands impossible to ignore.
      </p>
      <div className="pt-2">
        <a
          href={`mailto:${contactInfo.email}`}
          className="text-sm font-mono font-medium text-[#0A0A0A] hover:text-warm-gray underline underline-offset-4 transition-colors"
        >
          {contactInfo.email}
        </a>
      </div>
    </div>
  );
}
