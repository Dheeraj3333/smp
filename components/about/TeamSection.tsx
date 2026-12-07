import Image from "next/image";
import { studioTeam } from "@/lib/data/team";

export function TeamSection() {
  return (
    <div className="flex flex-col gap-8 py-16 border-t border-[#0A0A0A]/10">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#77756D]">
          DISCIPLINE LEADS
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0A0A0A]">
          CREATIVE LEADERSHIP
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {studioTeam.map((member) => (
          <div
            key={member.name}
            className="flex flex-col gap-4 p-6 rounded-2xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-[#0A0A0A]">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono uppercase tracking-wider text-[#77756D]">
                {member.discipline}
              </span>
              <h3 className="font-display text-xl font-bold text-[#0A0A0A] mt-1">
                {member.name}
              </h3>
              <span className="text-xs font-mono text-[#0A0A0A] mb-2 font-medium">
                {member.role}
              </span>
              <p className="text-xs text-[#77756D] leading-relaxed">
                {member.bio}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
