import { HeroHeadline } from "./HeroHeadline";
import { HeroSupporting } from "./HeroSupporting";
import { HeroCTA } from "./HeroCTA";
import { HeroShowreelTeaser } from "./HeroShowreelTeaser";

export function   Hero() {
  return (
    <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <HeroHeadline />
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <HeroSupporting />
            <HeroCTA />
          </div>
        </div>

        {/* <div className="pt-4 md:pt-8">
          <HeroShowreelTeaser />
        </div> */}
      </div>
    </section>
  );
}
