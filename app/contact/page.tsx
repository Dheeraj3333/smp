import type { Metadata } from "next";
import { ContactSection } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact & Inquiries — SMP Production",
  description:
    "Have something worth building? Send us your brief or project requirements and start the conversation.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col w-full">
      <ContactSection />
    </main>
  );
}
