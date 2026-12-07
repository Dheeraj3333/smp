import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";

export function ContactSection() {
  return (
    <section className="w-full pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-4 max-w-3xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
            09 / INITIATE PROJECT
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#0A0A0A] leading-[0.95]">
            HAVE SOMETHING <br />
            WORTH BUILDING?
          </h1>
          <p className="text-lg sm:text-xl text-[#77756D] font-normal leading-relaxed pt-2">
            Tell us what you&apos;re working on. We partner with ambitious brands ready to scale through strategy, film, design, and code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5 h-full">
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
