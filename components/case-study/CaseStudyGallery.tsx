import Image from "next/image";

interface GalleryItem {
  url: string;
  caption: string;
  aspectRatio?: string;
}

interface CaseStudyGalleryProps {
  gallery: GalleryItem[];
}

export function CaseStudyGallery({ gallery }: CaseStudyGalleryProps) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          05 / VISUAL ARCHIVE
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A]">
          Production & Behind The Scenes
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {gallery.map((item, index) => (
          <div
            key={item.url}
            className={`flex flex-col gap-3 ${index === 0 && gallery.length % 2 === 1 ? "md:col-span-2" : ""}`}
          >
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#0A0A0A]/10 bg-[#0A0A0A] aspect-[16/10]">
              <Image
                src={item.url}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <p className="text-xs font-mono text-[#77756D] italic">
              {item.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
